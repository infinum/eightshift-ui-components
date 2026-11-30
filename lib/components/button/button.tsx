import { __ } from '@wordpress/i18n';
import { useObjectRef } from 'react-aria';
import { ProgressBar, Button as ReactAriaButton, Toolbar } from 'react-aria-components';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from 'react';
import { Tooltip } from '../tooltip/tooltip';
import { buttonLayout, getButtonAppearance, type ButtonSize, type ButtonType } from './styles';
import type { Prettify } from '../../utilities/types';

type TooltipPlacement =
	| 'bottom'
	| 'bottom left'
	| 'bottom right'
	| 'bottom start'
	| 'bottom end'
	| 'top'
	| 'top left'
	| 'top right'
	| 'top start'
	| 'top end'
	| 'left'
	| 'left top'
	| 'left bottom'
	| 'start'
	| 'start top'
	| 'start bottom'
	| 'right'
	| 'right top'
	| 'right bottom'
	| 'end'
	| 'end top'
	| 'end bottom';

type ButtonTooltipProps = {
	theme?: 'light' | 'dark';
	offset?: number;
	crossOffset?: number;
	containerPadding?: number;
	openDelay?: number;
	closeDelay?: number;
	shouldFlip?: boolean;
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: (isOpen: boolean) => void;
	placement?: TooltipPlacement;
	className?: string;
	triggerRef?: RefObject<Element>;
	arrow?: boolean;
	disabled?: boolean;
};

type GlassTone = 'light' | 'dark' | 'accent';
type ButtonGroupType = 'segmented' | 'split';

const pendingGradient =
	'es:relative es:isolate es:before:pointer-events-none es:before:absolute es:before:inset-0 es:before:-z-10 es:before:rounded-[inherit] es:before:-bg-linear-75 es:before:from-transparent es:before:from-35% es:before:via-50% es:before:to-transparent es:before:to-65% es:motion-safe:before:shimmer-animation';
const glassStyles = {
	light: {
		base: 'es:backdrop-brightness-120 es:backdrop-saturate-150',
		rest: 'es:from-white/25 es:to-white/0 es:hover:from-white/35 es:hover:to-white/15 es:pressed:from-white/15',
		pending: 'es:before:via-white/35',
	},
	dark: {
		base: 'es:backdrop-brightness-75 es:backdrop-saturate-145',
		rest: 'es:from-black/40 es:to-black/24 es:hover:from-black/50 es:hover:to-black/34 es:pressed:from-black/55',
		pending: 'es:before:via-white/25',
	},
	accent: {
		base: 'es:bg-color-1400/55 es:backdrop-saturate-155',
		rest: 'es:from-color-1200/25 es:to-color-1200/0 es:hover:from-color-1200/35 es:pressed:bg-color-1600/70',
		pending: 'es:before:via-on-accent/25',
	},
};

type SharedButtonProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaButton>, 'children' | 'className' | 'isDisabled' | 'isPending' | 'onPress' | 'aria-label' | 'type'> & {
	children?: ReactNode;
	/** Icon to display within the button. */
	icon?: ReactNode;
	/** The size of the button. Defaults to `'default'`. */
	size?: ButtonSize;
	/** If `true`, the button is disabled. */
	disabled?: boolean;
	/** Classes to pass to the button. */
	className?: string;
	/** Tooltip text to display on hover. If set to `true` and an `aria-label` is not provided, the tooltip text will be used as the `aria-label`. */
	tooltip?: ReactNode;
	/** Function to run when the button is pressed. */
	onPress?: ComponentPropsWithoutRef<typeof ReactAriaButton>['onPress'];
	/** Ref to forward to the button. Use the same as the `ref` prop. */
	forwardedRef?: Ref<HTMLButtonElement>;
	/** Classes to pass to the tooltip wrapper. */
	wrapperClassName?: string;
	/** Props to pass to the tooltip. */
	tooltipProps?: ButtonTooltipProps;
	/** If `true`, the button is in a pending state, which can be used to indicate that an action is being processed. */
	pending?: boolean;
	/** ARIA label for the pending state, used for screen readers. Defaults to `'Loading'`. */
	pendingAriaLabel?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	'aria-label'?: string;
};

type ButtonProps = SharedButtonProps & {
	/** Visual variant. Defaults to `secondary`. */
	type?: ButtonType;
	/** Remove the shadow from filled buttons. */
	flat?: boolean;
};

type GlassButtonProps = SharedButtonProps & {
	/** Neutral light or dark overlay, or a tinted overlay using the current palette. Defaults to `dark`. */
	tone?: GlassTone;
};

// SAFETY: The tooltip adapter narrows the existing Tooltip props to the subset used by Button.
const TypedTooltip = Tooltip as (props: ButtonTooltipProps & { children?: ReactNode; text: ReactNode; wrapperClassName?: string }) => ReactNode;

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

const ButtonBase = (props: SharedButtonProps & { appearanceClassName: string }) => {
	const {
		children,
		icon,
		size = 'default',
		appearanceClassName,
		pending,
		pendingAriaLabel = __('Loading', 'eightshift-ui-components'),
		disabled,
		className,
		tooltip: rawTooltip,
		onPress,
		forwardedRef,
		wrapperClassName,
		tooltipProps,
		'aria-label': rawAriaLabel,
		hidden,
		...other
	} = props;

	const ariaLabel = rawAriaLabel ?? (isStringValue(children) ? children : __('Menu item', 'eightshift-ui-components'));
	let tooltip = rawTooltip;

	if (rawTooltip === true && ariaLabel.length > 0) {
		tooltip = ariaLabel;
	}

	const resolvedTooltip = tooltip === true ? ariaLabel : tooltip;

	const objRef = useObjectRef<HTMLButtonElement>(forwardedRef);

	if (hidden) {
		return null;
	}

	const component = (
		<ReactAriaButton
			onPress={onPress}
			isDisabled={disabled}
			isPending={pending}
			className={buttonLayout({
				hasIcon: Boolean(icon),
				iconOnly: Boolean(icon && !children),
				size,
				className: clsx(appearanceClassName, pending && 'es:cursor-wait', pending && !disabled && pendingGradient, className),
			})}
			ref={objRef}
			aria-label={ariaLabel}
			{...other}
		>
			{({ isPending }) => (
				<>
					{icon}
					{children}
					{isPending ? (
						<ProgressBar
							aria-label={pendingAriaLabel}
							className='es:sr-only'
							isIndeterminate
						/>
					) : null}
				</>
			)}
		</ReactAriaButton>
	);

	if (!resolvedTooltip) {
		return component;
	}

	return (
		<TypedTooltip
			text={resolvedTooltip}
			wrapperClassName={wrapperClassName}
			{...tooltipProps}
		>
			{component}
		</TypedTooltip>
	);
};

const StandardButton = ({ type = 'secondary', flat, disabled, pending, ...props }: Prettify<ButtonProps>) => {
	const selected = !disabled && (props['aria-pressed'] === true || props['aria-pressed'] === 'true');
	const selection = type === 'secondary' ? 'neutral' : 'accent';

	return (
		<ButtonBase
			{...props}
			disabled={disabled}
			pending={pending}
			appearanceClassName={clsx(
				getButtonAppearance({ type, selected: selected ? selection : undefined, disabled, flat, pending }),
				pending && !disabled && (selected ? 'es:before:via-white/30' : 'es:before:via-color-1000/20'),
			)}
		/>
	);
};

/** Action button. Use `Button.Glass` for translucent controls over imagery. */
export const Button = Object.assign(StandardButton, {
	Glass: ({ tone = 'dark', disabled, pending, ...props }: Prettify<GlassButtonProps>) => (
		<ButtonBase
			{...props}
			disabled={disabled}
			pending={pending}
			appearanceClassName={clsx(
				'es:overflow-clip es:inset-shadow-[0_1px_2px_#fff4,0_0_0_1px_#fff2] es:backdrop-blur-lg es:forced-colors:inset-shadow-none',
				!disabled && !pending && 'es:motion-safe:pressed:scale-98',
				!disabled && 'es:backdrop-contrast-95',
				!disabled && tone === 'accent' ? 'es:text-on-accent' : 'es:text-white',
				disabled && 'es:bg-black/35 es:opacity-60',
				!disabled && glassStyles[tone].base,
				!disabled && clsx('es:bg-radial-[at_50%_75%]', glassStyles[tone].rest),
				!disabled && pending && glassStyles[tone].pending,
			)}
		/>
	),
});

type ButtonGroupProps = Omit<ComponentPropsWithoutRef<typeof Toolbar>, 'children' | 'className' | 'orientation'> & {
	children?: ReactNode;
	className?: string;
	vertical?: boolean;
	type?: ButtonGroupType;
	hidden?: boolean;
};

/**
 * A wrapper for `Button` or `ToggleButton` components that visually groups them and ensures proper keyboard navigation.
 *
 * **Note**: Only intended for horizontal groups of buttons that don't wrap.
 *
 * @component
 * @param {ButtonGroupProps} props - Component props.
 *
 * @returns {JSX.Element} The ButtonGroup component.
 *
 * @example
 * <ButtonGroup>
 * 	<Button />
 * 	<Button />
 * 	<Button />
 * </ButtonGroup>
 */
export const ButtonGroup = (props: Prettify<ButtonGroupProps>) => {
	const { children, className, vertical, hidden, type = 'segmented', ...rest } = props;

	if (hidden) {
		return null;
	}

	return (
		<Toolbar
			className={clsx(
				'es:flex',
				type === 'segmented' && [
					'es:isolate es:gap-0 es:*:relative es:[&_button]:scale-none! es:[&_button]:shadow-none!',
					'es:*:[:focus-within]:z-10 es:[&>:where([aria-pressed=true],:has(>button[aria-pressed=true]))]:z-1',
				],
				type === 'segmented' &&
					!vertical &&
					'es:[&>:not(:first-child)_button]:rounded-s-none! es:[&>:not(:last-child)]:-me-px es:[&>:not(:last-child)_button]:rounded-e-none! es:[&>button:not(:first-child)]:rounded-s-none! es:[&>button:not(:last-child)]:rounded-e-none!',
				type === 'segmented' &&
					vertical &&
					'es:flex-col es:[&>:not(:first-child)_button]:rounded-t-none! es:[&>:not(:last-child)]:-mb-px es:[&>:not(:last-child)_button]:rounded-b-none! es:[&>button:not(:first-child)]:rounded-t-none! es:[&>button:not(:last-child)]:rounded-b-none!',
				type === 'segmented' && !vertical && 'es-button-group-h',
				type === 'segmented' && vertical && 'es-button-group-v',
				type === 'split' && !vertical && 'es:gap-5',
				type === 'split' && vertical && 'es:flex-col es:gap-4',
				className,
			)}
			orientation={vertical ? 'vertical' : 'horizontal'}
			{...rest}
		>
			{children}
		</Toolbar>
	);
};
