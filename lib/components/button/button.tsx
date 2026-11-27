import { __ } from '@wordpress/i18n';
import { useObjectRef } from 'react-aria';
import { ProgressBar, Button as ReactAriaButton, Toolbar } from 'react-aria-components';
import { clsx } from 'clsx';
import { cva } from 'class-variance-authority';
import { type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from 'react';
import { Tooltip } from '../tooltip/tooltip';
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

type ButtonSize = 'small' | 'default' | 'large';
type ButtonType = 'primary' | 'secondary' | 'ghost' | 'outline';
type GlassTone = 'light' | 'dark' | 'accent';
type ButtonGroupType = 'segmented' | 'split';

const quietButton = 'es:text-gray-1300 es:hover:bg-color-200 es:hover:text-color-1400 es:pressed:bg-color-200 es:pressed:text-color-1400';
const buttonStyles = {
	primary:
		'es:bg-color-100 es:text-color-1400 es:pressed:bg-color-200 es:[--es-uic-button-edge:var(--es-uic-color-300)] es:[--es-uic-button-shade:light-dark(var(--es-uic-color-400),var(--es-uic-color-200))] es:[--es-uic-button-inner:var(--es-uic-color-200)]',
	secondary:
		'es:bg-gray-100 es:text-gray-1400 es:pressed:bg-gray-200 es:[--es-uic-button-edge:var(--es-uic-gray-300)] es:[--es-uic-button-shade:light-dark(var(--es-uic-gray-400),var(--es-uic-gray-200))] es:[--es-uic-button-inner:var(--es-uic-gray-200)]',
	ghost: quietButton,
	outline: clsx(
		quietButton,
		'es:inset-ring es:inset-ring-gray-400 es:hover:inset-ring-color-500 es:focus-visible:inset-ring-color-500 es:aria-pressed:inset-ring-color-500 es:pressed:inset-ring-color-500',
	),
};
const buttonEdge = 'es:inset-ring es:inset-ring-(--es-uic-button-edge)';
const buttonDepth =
	'es:inset-shadow-[0_1px_light-dark(transparent,var(--es-uic-button-highlight)),0_-1px_var(--es-uic-button-shade),0_0_0_1px_var(--es-uic-button-edge),0_2px_light-dark(var(--es-uic-button-highlight),transparent),0_-8px_8px_-2px_light-dark(var(--es-uic-button-inner),transparent),0_8px_8px_-2px_light-dark(transparent,var(--es-uic-button-inner))] es:forced-colors:inset-shadow-none';
const selectedButton =
	'es:bg-[oklch(from_var(--es-uic-button-seed)_55%_c_h)] es:text-white es:pressed:bg-[oklch(from_var(--es-uic-button-seed)_50%_c_h)] es:[--es-uic-button-edge:oklch(from_var(--es-uic-button-seed)_50%_c_h)] es:[--es-uic-button-shade:light-dark(oklch(from_var(--es-uic-button-seed)_30%_c_h),var(--es-uic-button-edge))] es:[--es-uic-button-inner:light-dark(var(--es-uic-button-edge),#fff3)] es:[--es-uic-button-highlight:light-dark(#fff3,#fff6)]';
const pendingGradient =
	'es:relative es:isolate es:before:pointer-events-none es:before:absolute es:before:inset-0 es:before:-z-10 es:before:rounded-[inherit] es:before:-bg-linear-75 es:before:from-transparent es:before:from-35% es:before:via-50% es:before:to-transparent es:before:to-65% es:motion-safe:before:shimmer-animation';
const glassStyles = {
	light: {
		base: 'es:backdrop-brightness-120 es:backdrop-saturate-120',
		rest: 'es:from-white/25 es:to-white/0 es:hover:from-white/35 es:hover:to-white/15 es:pressed:from-white/15',
		pending: 'es:before:via-white/35',
	},
	dark: {
		base: 'es:backdrop-brightness-75 es:backdrop-saturate-115',
		rest: 'es:from-black/45 es:to-black/30 es:hover:from-black/55 es:hover:to-black/40 es:pressed:from-black/60',
		pending: 'es:before:via-white/25',
	},
	accent: {
		base: 'es:bg-color-1400/65 es:backdrop-saturate-125',
		rest: 'es:from-color-1200/25 es:to-color-1200/0 es:hover:from-color-1200/35 es:pressed:bg-color-1600/70',
		pending: 'es:before:via-on-accent/25',
	},
};

const createComponentClasses = ({ className, pending }: { className?: string; pending?: boolean }) =>
	cva(
		[
			'es:font-normal es:font-roundness-100',
			'es:flex es:items-center es:justify-center',
			'es:text-13 es:transition-plus es:duration-300 es:ease-spring-smooth',
			'es:outline-color-900 es:outline-none es:focus-visible:outline-2 es:focus-visible:outline-offset-2 es:focus-visible:outline-solid es:forced-colors:outline-[Highlight]',
			'es:text-box-trim',
			'es:leading-none',
			'es:btn-group-h:not-first:rounded-l-4',
			'es:btn-group-h:not-last:rounded-r-4',
			'es:btn-group-v:not-first:rounded-t-4',
			'es:btn-group-v:not-last:rounded-b-4',
			pending && 'es:cursor-wait',
			className,
		],
		{
			variants: {
				size: {
					small: 'es:gap-3 es:rounded-7',
					default: 'es:gap-5 es:rounded-9 es:icon:size-20',
					large: 'es:gap-6 es:rounded-11 es:icon:size-20',
				},
				hasIcon: { true: null, false: null },
				iconOnly: { true: null, false: null },
			},
			compoundVariants: [
				{ size: 'small', iconOnly: false, class: 'es:h-32 es:min-w-32' },
				{ size: 'small', iconOnly: true, class: 'es:size-32 es:icon:size-20' },
				{ size: 'small', hasIcon: false, iconOnly: false, class: 'es:px-8 es:icon:size-20' },
				{ size: 'small', hasIcon: true, iconOnly: false, class: 'es:px-6 es:icon:size-16' },
				{ size: 'default', iconOnly: false, class: 'es:h-36 es:min-w-36' },
				{ size: 'default', iconOnly: true, class: 'es:size-36' },
				{ size: 'default', hasIcon: false, iconOnly: false, class: 'es:px-10' },
				{ size: 'default', hasIcon: true, iconOnly: false, class: 'es:px-8' },
				{ size: 'large', iconOnly: false, class: 'es:h-40 es:min-w-40' },
				{ size: 'large', iconOnly: true, class: 'es:size-40' },
				{ size: 'large', hasIcon: false, iconOnly: false, class: 'es:px-12' },
				{ size: 'large', hasIcon: true, iconOnly: false, class: 'es:px-10' },
			],
		},
	);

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
	const componentClasses = createComponentClasses({
		className: clsx(appearanceClassName, pending && !disabled && pendingGradient, className),
		pending,
	});

	if (hidden) {
		return null;
	}

	const component = (
		<ReactAriaButton
			onPress={onPress}
			isDisabled={disabled}
			isPending={pending}
			className={componentClasses({
				hasIcon: Boolean(icon),
				iconOnly: Boolean(icon && !children),
				size,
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
	const filled = type === 'primary' || type === 'secondary' || selected;

	return (
		<ButtonBase
			{...props}
			disabled={disabled}
			pending={pending}
			appearanceClassName={clsx(
				!disabled && !selected && buttonStyles[type],
				selected && selectedButton,
				selected && (type === 'secondary' ? 'es:[--es-uic-button-seed:var(--es-uic-gray-1000)]' : 'es:[--es-uic-button-seed:var(--es-uic-color-1000)]'),
				'es:forced-colors:forced-color-adjust-none es:forced-colors:before:hidden',
				selected && 'es:forced-colors:bg-[Highlight]! es:forced-colors:text-[HighlightText]! es:forced-colors:inset-ring-[Highlight]!',
				!selected && 'es:forced-colors:bg-[ButtonFace]! es:forced-colors:text-[ButtonText]! es:forced-colors:disabled:text-[GrayText]!',
				type !== 'ghost' && !selected && 'es:forced-colors:inset-ring es:forced-colors:inset-ring-[ButtonBorder]! es:forced-colors:disabled:inset-ring-[GrayText]!',
				type === 'ghost' && !selected && !disabled && 'es:forced-colors:inset-ring-[ButtonBorder] es:forced-colors:hover:inset-ring es:forced-colors:pressed:inset-ring',
				pending && !disabled && (selected ? 'es:before:via-white/30' : 'es:before:via-color-1000/20'),
				disabled && 'es:text-gray-600',
				disabled && (type === 'primary' || type === 'secondary') && 'es:bg-gray-300',
				disabled && type === 'outline' && 'es:inset-ring es:inset-ring-gray-400',
				!disabled && !pending && 'es:motion-safe:pressed:scale-99',
				!disabled && filled && !selected && 'es:[--es-uic-button-highlight:light-dark(#fffc,#ffffff26)]',
				!disabled && filled && flat && buttonEdge,
				!disabled && filled && !flat && buttonDepth,
				selected && 'es:forced-colors:inset-ring',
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
				'es:overflow-clip es:shadow-xs es:inset-ring es:shadow-black/15 es:inset-ring-white/20 es:backdrop-blur-md',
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
