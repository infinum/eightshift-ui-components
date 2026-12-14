import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import type { Prettify } from '../../utilities/types';
import { useCallback, useContext, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Dialog, DialogTrigger, OverlayArrow, OverlayTriggerStateContext, PopoverContext, Popover as ReactAriaPopover } from 'react-aria-components';
import { Button } from '../button/button';
import { ResizingContent } from './resizing-popover';

type ReactAriaPopoverProps = ComponentPropsWithoutRef<typeof ReactAriaPopover>;
type DialogProps = Omit<ComponentPropsWithoutRef<typeof Dialog>, 'className' | 'aria-label'>;

type PopoverPlacement = ReactAriaPopoverProps['placement'];

export type PopoverProps = DialogProps & {
	/** Animate content height changes while open. Defaults to `false`. */
	animateHeight?: boolean;
	/** Ref of the trigger button. In uncontrolled mode, this element will be used to open the popover. In controlled mode, the popover will be anchored to this element. */
	triggerRef?: ReactAriaPopoverProps['triggerRef'];
	/** (**Controlled mode**) If `true`, the popover is open by default. */
	openByDefault?: boolean;
	/** (**Uncontrolled mode**) If `true`, the popover is open. */
	isOpen?: boolean;
	/** (**Uncontrolled mode**) Function to run when the popover is opened or closed. `(isOpen: boolean) => void`. */
	onOpenChange?: (isOpen: boolean) => void;
	/** The placement of the popover. */
	placement?: PopoverPlacement;
	/** Classes to pass to the popover contents. */
	className?: string;
	/** Classes to pass to the popover wrapper. */
	wrapperClassName?: string;
	/** Styles to pass to the popover. */
	style?: CSSProperties;
	/** Offset from the trigger element, on the same axis as the placement of the popover (e.g. if `placement` is `left`, this controls the horizontal spacing from the element). */
	offset?: number;
	/** Offset from the trigger element, on the opposite axis as the placement of the popover (e.g. if `placement` is `left`, this controls the vertical spacing from the element). */
	crossOffset?: number;
	/** Space that should be left between the popover and the edge of the container (the default container is browser window). */
	containerPadding?: number;
	/** If `true`, the popover should flip when there is not enough space. */
	shouldFlip?: boolean;
	/** Allows ignoring close events for certain elements. `(element: HTMLElement) => boolean`. Defaults to `() => true`. */
	shouldCloseOnInteractOutside?: (element: Element) => boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	popoverProps?: Omit<
		ReactAriaPopoverProps,
		| 'children'
		| 'className'
		| 'triggerRef'
		| 'isOpen'
		| 'onOpenChange'
		| 'defaultOpen'
		| 'placement'
		| 'offset'
		| 'crossOffset'
		| 'containerPadding'
		| 'shouldFlip'
		| 'shouldCloseOnInteractOutside'
		| 'style'
	>;
	'aria-label'?: string | false;
	/** If `true`, the popover will display an arrow pointing to the trigger element. */
	showArrow?: boolean;
};

function PopoverTriggerButton({ tooltipProps, ...props }: ComponentPropsWithoutRef<typeof Button>) {
	const state = useContext(OverlayTriggerStateContext);
	const resolvedTooltipProps = state?.isOpen ? { ...tooltipProps, disabled: true } : tooltipProps;

	return (
		<Button
			{...props}
			tooltipProps={resolvedTooltipProps}
		/>
	);
}

type TriggeredPopoverProps = Omit<PopoverProps, 'triggerRef' | 'isOpen'> & {
	/** Allows using a custom trigger element. */
	trigger?: ReactNode;
	/** The icon for the built-in trigger button. */
	triggerButtonIcon?: ReactNode;
	/** The label for the built-in trigger button. */
	triggerButtonLabel?: ReactNode;
	/** Props to pass to the built-in trigger button. */
	triggerButtonProps?: ComponentPropsWithoutRef<typeof Button>;
};

/**
 * A popover component.
 *
 * Two modes of operation are supported:
 * - **controlled mode**: pass `isOpen` and `onOpenChange` to control when the popover is open.
 * - **uncontrolled mode**: pass `openByDefault` to set the initial popover state. The show/hide state will be managed internally, based on the interaction with the trigger button.
 *
 * @component
 * @param {PopoverProps} props - Component props.
 *
 * @returns {JSX.Element} The Popover component.
 *
 * @example
 * const ref = useRef(null);
 *
 * <Button forwardedRef={ref}>Open popover</Button>
 *
 * <Popover
 * 	triggerRef={ref}
 * 	openByDefault
 * >
 * 	...
 * </Popover>
 *
 * @example
 * const [open, setOpen] = useState(false);
 *
 * <Button onPress={() => setOpen(true)}>Open popover</Button>
 *
 * <Popover
 * 	onOpenChange={setOpen}
 * 	isOpen={open}
 * 	triggerRef={ref}
 * >
 * 	...
 * </Popover>
 */
const PopoverBase = (props: Prettify<PopoverProps>) => {
	const {
		children,
		animateHeight = false,
		triggerRef,
		openByDefault,
		isOpen,
		onOpenChange,
		placement,
		className,
		wrapperClassName,
		style,
		offset,
		crossOffset,
		containerPadding,
		shouldFlip,
		shouldCloseOnInteractOutside = () => true,
		showArrow,
		'aria-label': rawAriaLabel,
		hidden,
		popoverProps,
		...other
	} = props;

	const context = useContext(PopoverContext);
	const anchorRef = triggerRef ?? (context && 'triggerRef' in context ? context.triggerRef : undefined);

	const [theme, setTheme] = useState<{ colorScheme: string; tint: string }>();
	const captureTheme = useCallback(
		(element: HTMLElement | null) => {
			if (!element) return;
			const anchor = anchorRef?.current;
			const computed = anchor?.ownerDocument.defaultView?.getComputedStyle(anchor);
			setTheme(computed ? { colorScheme: computed.colorScheme, tint: computed.getPropertyValue('--es-uic-tint-seed') } : undefined);
		},
		[anchorRef],
	);
	const inheritTint = theme?.tint && !wrapperClassName?.includes('es-uic-theme-');
	const inheritedStyle: CSSProperties & { '--es-uic-tint'?: string } = {};
	if (inheritTint) inheritedStyle['--es-uic-tint'] = theme.tint;
	if (theme && !/\bes-uic-(light|dark)\b/.test(wrapperClassName ?? '')) inheritedStyle.colorScheme = theme.colorScheme;

	let content = children;
	if (animateHeight) {
		// oxlint-disable-next-line anti-slop/no-runtime-typeof -- React Aria's children API accepts either a node or a render function.
		const renderContent = typeof children === 'function' ? children : () => children;
		content = (dialog) => <ResizingContent>{renderContent(dialog)}</ResizingContent>;
	}

	let ariaLabel = rawAriaLabel;

	if (ariaLabel === false) {
		ariaLabel = undefined;
	}

	if (hidden) {
		return null;
	}

	return (
		<ReactAriaPopover
			ref={captureTheme}
			shouldFlip={shouldFlip}
			shouldCloseOnInteractOutside={shouldCloseOnInteractOutside}
			triggerRef={triggerRef}
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			defaultOpen={openByDefault}
			placement={placement}
			offset={offset}
			crossOffset={crossOffset}
			containerPadding={containerPadding}
			className={({ isEntering, isExiting }) =>
				clsx(
					'es:popover-surface es:font-sans',
					inheritTint && 'es-uic-theme-custom',
					isEntering && 'es:motion-safe:motion-opacity-in-0 es:motion-safe:motion-ease-out es:motion-safe:motion-duration-150',
					isEntering && 'es:motion-safe:placement-top:motion-translate-y-in-[4px] es:motion-safe:placement-bottom:motion-translate-y-in-[-4px]',
					isEntering && 'es:motion-safe:placement-left:motion-translate-x-in-[4px] es:motion-safe:placement-right:motion-translate-x-in-[-4px]',
					isExiting && 'es:pointer-events-none es:motion-safe:motion-opacity-out-0 es:motion-safe:motion-ease-in es:motion-safe:motion-duration-100',
					isExiting && 'es:motion-safe:placement-top:motion-translate-y-out-[4px] es:motion-safe:placement-bottom:motion-translate-y-out-[-4px]',
					isExiting && 'es:motion-safe:placement-left:motion-translate-x-out-[4px] es:motion-safe:placement-right:motion-translate-x-out-[-4px]',
					wrapperClassName,
				)
			}
			style={{ ...inheritedStyle, ...style }}
			{...popoverProps}
		>
			{showArrow && (
				<OverlayArrow className='es:group'>
					<svg
						width={12}
						height={12}
						viewBox='0 0 12 12'
						className={clsx(
							'es:block es:fill-(--es-uic-popover-surface) es:stroke-(--es-uic-popover-edge) es:stroke-1',
							'es:group-placement-top:-translate-y-px',
							'es:group-placement-bottom:translate-y-px es:group-placement-bottom:rotate-180',
							'es:group-placement-left:-translate-x-px es:group-placement-left:-rotate-90',
							'es:group-placement-right:translate-x-px es:group-placement-right:rotate-90',
						)}
					>
						<path d='M0 0 L6 6 L12 0' />
					</svg>
				</OverlayArrow>
			)}
			<Dialog
				className={clsx('es:max-h-[inherit] es:text-sm es:outline-hidden es:overridable:overflow-y-auto es:overridable:p-12', className)}
				aria-label={ariaLabel}
				{...other}
			>
				{content}
			</Dialog>
		</ReactAriaPopover>
	);
};
/**
 * A simple version of the Popover component that includes a trigger button.
 * The control of the popover is handled internally. A custom trigger can be provided.
 *
 * If you need more control over the trigger, use the Popover component directly.
 *
 * @component
 * @param {TriggeredPopoverProps} props - Component props.
 *
 * @returns {JSX.Element} The popover and its trigger.
 *
 * @example
 * <Popover.WithTrigger>
 * 	...
 * </Popover.WithTrigger>
 */
const PopoverWithTrigger = (props: Prettify<TriggeredPopoverProps>) => {
	const {
		trigger,
		triggerButtonIcon,
		triggerButtonLabel = !triggerButtonIcon ? __('Open', 'eightshift-ui-components') : undefined,
		triggerButtonProps,
		children,
		onOpenChange,
		openByDefault,
		placement,
		style,
		className,
		offset,
		crossOffset,
		containerPadding,
		hidden,
		...rest
	} = props;

	if (hidden) {
		return null;
	}

	return (
		<DialogTrigger
			defaultOpen={openByDefault}
			onOpenChange={onOpenChange}
		>
			{trigger}
			{!trigger ? (
				<PopoverTriggerButton
					icon={triggerButtonIcon}
					{...triggerButtonProps}
				>
					{triggerButtonLabel}
				</PopoverTriggerButton>
			) : null}
			<PopoverBase
				placement={placement}
				offset={offset}
				crossOffset={crossOffset}
				containerPadding={containerPadding}
				className={className}
				style={style}
				{...rest}
			>
				{children}
			</PopoverBase>
		</DialogTrigger>
	);
};

/** A popover for custom anchoring or use with a trigger via `.WithTrigger`. */
export const Popover = Object.assign(PopoverBase, { WithTrigger: PopoverWithTrigger });
