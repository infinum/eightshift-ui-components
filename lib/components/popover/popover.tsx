import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import type { Prettify } from '../../utilities/types';
import { type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Dialog, DialogTrigger, OverlayArrow, Popover as ReactAriaPopover } from 'react-aria-components';
import { Button } from '../button/button';

type ReactAriaPopoverProps = ComponentPropsWithoutRef<typeof ReactAriaPopover>;
type DialogProps = Omit<ComponentPropsWithoutRef<typeof Dialog>, 'children' | 'className' | 'aria-label'>;

type PopoverPlacement = ReactAriaPopoverProps['placement'];

export type PopoverProps = DialogProps & {
	children?: ReactNode;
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

	let ariaLabel = rawAriaLabel;

	if (ariaLabel === false) {
		ariaLabel = undefined;
	}

	if (hidden) {
		return null;
	}

	return (
		<ReactAriaPopover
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
					'es:font-sans',
					'es:[--es-uic-popover-edge:light-dark(rgb(0_0_0/0.06),rgb(255_255_255/0.2))] es:[--es-uic-popover-surface:light-dark(color-mix(in_oklab,var(--es-uic-canvas)_90%,transparent),color-mix(in_oklab,var(--es-uic-gray-100)_85%,transparent))]',
					'es:rounded-12 es:bg-(--es-uic-popover-surface) es:outline es:outline-(--es-uic-popover-edge) es:forced-colors:outline-[CanvasText]',
					'es:drop-shadow-[0_8px_20px_light-dark(rgb(0_0_0/0.12),rgb(0_0_0/0.5))] es:forced-colors:drop-shadow-none',
					'es:backdrop-blur-md es:forced-colors:backdrop-blur-none',
					'es:placement-top:origin-bottom-left es:placement-bottom:origin-top-left',
					'es:placement-left:origin-right es:placement-right:origin-left',
					'es:motion-ease-spring-bouncy',
					isEntering && 'es:motion-duration-300 es:*:pointer-events-none',
					'es:placement-top:origin-bottom-left es:placement-bottom:origin-top-left',
					isEntering && 'es:motion-opacity-in-0 es:motion-scale-x-in-95 es:motion-scale-y-in-90',
					isEntering && 'es:placement-top:motion-translate-y-in-[0.25rem] es:placement-bottom:motion-translate-y-in-[-0.25rem]',
					isExiting && 'es:motion-opacity-out-0 es:motion-scale-x-out-95 es:motion-scale-y-out-90 es:motion-duration-200',
					isExiting && 'es:placement-top:motion-translate-y-out-[0.25rem] es:placement-bottom:motion-translate-y-out-[-0.25rem]',
					wrapperClassName,
				)
			}
			style={style}
			{...popoverProps}
		>
			{showArrow && (
				<OverlayArrow className='es:group'>
					<svg
						width={12}
						height={12}
						viewBox='0 0 12 12'
						className={clsx(
							'es:block es:fill-(--es-uic-popover-surface) es:stroke-(--es-uic-popover-edge) es:stroke-1 es:forced-colors:fill-[Canvas] es:forced-colors:stroke-[CanvasText]',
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
				className={clsx('es:text-sm es:outline-hidden es:overridable:p-12', className)}
				aria-label={ariaLabel}
				{...other}
			>
				{children}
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
		<DialogTrigger onOpenChange={onOpenChange}>
			{trigger}
			{!trigger ? (
				<Button
					icon={triggerButtonIcon}
					{...triggerButtonProps}
				>
					{triggerButtonLabel}
				</Button>
			) : null}
			<PopoverBase
				placement={placement}
				openByDefault={openByDefault}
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
