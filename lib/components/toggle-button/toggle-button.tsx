import { cva, type VariantProps } from 'class-variance-authority';
import clsx from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { ToggleButton as ReactAriaToggleButton } from 'react-aria-components';
import { Tooltip } from '../tooltip/tooltip';
import type { Prettify } from '../../utilities/types';

const componentClasses = cva(
	[
		'es:font-normal es:font-roundness-100',
		'es:flex es:items-center es:justify-center',
		'es:text-13 es:transition-plus es:duration-300 es:ease-spring-smooth',
		'es:any-focus:outline-hidden',
		'es:focus-visible:ring-2',
		'es:shrink-0',
		'es:text-box-trim',
		'es:leading-none',
		'es:icon:size-5',
	],
	{
		variants: {
			size: {
				small: 'es:gap-0.75',
				default: 'es:gap-1.25',
				large: 'es:gap-1.5',
			},
			selected: {
				false: [
					'es:btn-group-h:not-pressed:not-after-current:not-first:rounded-l-sm',
					'es:btn-group-h:not-pressed:not-before-current:not-last:rounded-r-sm',
					'es:btn-group-v:not-pressed:not-after-current:not-first:rounded-t-sm',
					'es:btn-group-v:not-pressed:not-before-current:not-last:rounded-b-sm',
				],
				true: null,
			},
			flat: {
				true: null,
				false: null,
			},
			type: {
				default: null,
				ghost: null,
				outline: null,
				simple: null,
			},
			disabled: {
				true: null,
				false: null,
			},
			hasIcon: {
				true: null,
				false: null,
			},
			iconOnly: {
				true: null,
				false: null,
			},
		},
		compoundVariants: [
			{
				size: 'small',
				selected: true,
				class: 'es:rounded-xl',
			},
			{
				size: 'default',
				selected: true,
				class: 'es:rounded-14',
			},
			{
				size: 'large',
				selected: true,
				class: 'es:rounded-18',
			},
			{
				size: 'small',
				selected: false,
				class: 'es:rounded-lg es:hover:rounded-10! es:pressed:rounded-xl!',
			},
			{
				size: 'default',
				selected: false,
				class: 'es:rounded-10 es:hover:rounded-xl! es:pressed:rounded-14!',
			},
			{
				size: 'large',
				selected: false,
				class: 'es:rounded-xl es:hover:rounded-2xl! es:pressed:rounded-18!',
			},
			{
				type: 'default',
				disabled: false,
				selected: false,
				class: [
					'es:text-ink',
					'es:bg-canvas es:bg-linear-to-b es:from-black/2 es:from-25% es:to-black/4',
					'es:inset-ring es:inset-ring-gray-1200/20',
					'es:inset-shadow-sm es:inset-shadow-white/75',
					'es:hover:bg-gray-200 es:hover:text-color-1400 es:hover:inset-shadow-white/10 es:hover:inset-ring-gray-400',
					'es:pressed:bg-gray-200 es:pressed:text-color-1600 es:pressed:inset-shadow-white/10 es:pressed:inset-ring-gray-400',
					'es:focus-visible:bg-color-100 es:focus-visible:text-color-1600 es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'default',
				disabled: false,
				selected: false,
				flat: false,
				class: 'es:shadow-xs es:shadow-black/5',
			},
			{
				type: 'default',
				disabled: false,
				selected: true,
				class: [
					'es:font-normal es:font-roundness-0',
					'es:any-icon:drop-shadow-xs es:any-icon:drop-shadow-color-1200/25',
					'es:text-on-accent es:text-shadow-color-1400/30 es:text-shadow-xs',
					'es:bg-color-900 es:bg-linear-to-b es:from-color-1200/10 es:from-30% es:to-color-1200/30',
					'es:inset-ring es:inset-ring-color-1000',
					'es:inset-shadow-sm es:inset-shadow-color-100/25',
					'es:hover:from-color-1200/20 es:hover:to-color-1200/40',
					'es:pressed:from-color-1200/30 es:pressed:to-color-1200/50',
					'es:focus-visible:bg-color-1000 es:focus-visible:ring-color-900/30 es:focus-visible:inset-ring-color-1100',
				],
			},
			{
				type: 'default',
				disabled: false,
				selected: true,
				flat: false,
				class: 'es:shadow-xs es:shadow-color-1400/30',
			},
			{
				type: 'simple',
				disabled: false,
				selected: false,
				class: [
					'es:text-ink',
					'es:bg-radial-[at_50%_5%] es:from-gray-900/6 es:from-50% es:to-gray-900/12',
					'es:hover:bg-gray-200 es:hover:from-color-1000/4 es:hover:to-color-1000/10 es:hover:text-color-1400 es:hover:inset-shadow-white/10 es:hover:inset-ring-gray-400',
					'es:pressed:bg-gray-200 es:pressed:text-color-1600 es:pressed:inset-shadow-white/10 es:pressed:inset-ring-gray-400',
					'es:focus-visible:bg-color-100 es:focus-visible:text-color-1600 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'simple',
				disabled: false,
				selected: true,
				class: [
					'es:text-on-accent',
					'es:bg-radial-[at_50%_5%] es:from-color-1000/75 es:from-50% es:to-color-1000 es:text-on-accent es:text-shadow-black/15 es:text-shadow-xs',
					'es:focus-visible:bg-color-100 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
					'es:inset-ring es:inset-ring-color-1200/15',
				],
			},
			{
				type: 'ghost',
				disabled: false,
				selected: false,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-br es:from-gray-300/0 es:to-gray-300/0 es:text-gray-1100',
					'es:hover:from-gray-300/30 es:hover:to-gray-300/50 es:hover:text-color-1600',
					'es:pressed:from-color-1000/5 es:pressed:to-color-1000/15 es:pressed:text-color-1400',
					'es:focus-visible:bg-color-100 es:focus-visible:text-color-1600 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'ghost',
				disabled: false,
				selected: true,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-br es:from-color-1000/70 es:to-color-1000/90 es:text-on-accent',
					'es:inset-ring es:inset-ring-color-1200/10',
					'es:focus-visible:bg-color-100 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'outline',
				disabled: false,
				selected: false,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-br es:from-gray-300/0 es:to-gray-300/0 es:text-gray-1100',
					'es:inset-ring es:inset-ring-gray-1100/12',
					'es:hover:from-gray-300/30 es:hover:to-gray-300/50 es:hover:text-color-1600 es:hover:inset-ring-color-1600/6',
					'es:pressed:from-color-1000/5 es:pressed:to-color-1000/15 es:pressed:text-color-1400',
					'es:focus-visible:bg-color-100 es:focus-visible:text-color-1600 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'outline',
				disabled: false,
				selected: true,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-br es:from-color-1000/70 es:to-color-1000/90 es:text-on-accent',
					'es:inset-ring es:inset-ring-color-1200/10',
					'es:focus-visible:bg-color-100 es:focus-visible:inset-ring es:focus-visible:ring-color-900/30 es:focus-visible:inset-shadow-color-400/10 es:focus-visible:inset-ring-color-900',
				],
			},
			{
				type: 'default',
				disabled: true,
				class: ['es:bg-linear-to-br es:from-gray-100 es:to-gray-200', 'es:text-gray-500 es:any-icon:text-gray-500/50', 'es:inset-ring es:inset-ring-gray-300'],
			},
			{
				type: 'ghost',
				disabled: true,
				class: ['es:text-gray-900 es:any-icon:text-gray-900/50'],
			},
			{
				type: 'outline',
				disabled: true,
				class: ['es:text-gray-900 es:any-icon:text-gray-900/50', 'es:inset-ring es:inset-ring-gray-200'],
			},
			{
				size: 'small',
				iconOnly: false,
				class: 'es:h-8 es:min-w-8',
			},
			{
				size: 'small',
				iconOnly: true,
				class: 'es:size-8',
			},
			{
				size: 'small',
				hasIcon: false,
				iconOnly: false,
				class: 'es:px-2',
			},
			{
				size: 'small',
				hasIcon: true,
				iconOnly: false,
				class: 'es:px-1.5',
			},
			{
				size: 'default',
				iconOnly: false,
				class: 'es:h-9 es:min-w-9',
			},
			{
				size: 'default',
				iconOnly: true,
				class: 'es:size-9',
			},
			{
				size: 'default',
				hasIcon: false,
				iconOnly: false,
				class: 'es:px-2.5',
			},
			{
				size: 'default',
				hasIcon: true,
				iconOnly: false,
				class: 'es:px-2',
			},
			{
				size: 'large',
				iconOnly: false,
				class: 'es:h-10 es:min-w-10',
			},
			{
				size: 'large',
				iconOnly: true,
				class: 'es:size-10',
			},
			{
				size: 'large',
				hasIcon: false,
				iconOnly: false,
				class: 'es:px-3',
			},
			{
				size: 'large',
				hasIcon: true,
				iconOnly: false,
				class: 'es:px-2.5',
			},
		],
		defaultVariants: {
			selected: false,
			disabled: false,
			flat: false,
			type: 'default',
			size: 'default',
			hasIcon: false,
			iconOnly: false,
		},
	},
);

type ToggleButtonSize = NonNullable<VariantProps<typeof componentClasses>['size']>;
type ToggleButtonType = NonNullable<VariantProps<typeof componentClasses>['type']>;

type ReactAriaToggleButtonProps = ComponentPropsWithoutRef<typeof ReactAriaToggleButton>;
type TooltipComponentProps = ComponentPropsWithoutRef<typeof Tooltip>;

type ToggleButtonProps = Omit<ReactAriaToggleButtonProps, 'children' | 'className' | 'isSelected' | 'isDisabled' | 'onChange'> & {
	children?: ReactNode;
	/** Icon to display within the button. */
	icon?: ReactNode;
	/** The size of the button. Defaults to `default`. */
	size?: ToggleButtonSize;
	/** The type of the button. Defaults to `default`. */
	type?: ToggleButtonType;
	/** If `true`, the button is disabled. */
	disabled?: boolean;
	/** Classes to pass to the button. */
	className?: string;
	/** Tooltip text to display on hover. */
	tooltip?: string | boolean;
	/** Whether the button is selected. */
	selected: boolean;
	/** Function to run when the toggle state changes. */
	onChange?: (value: boolean) => void;
	/** Classes to pass to the tooltip wrapper. */
	wrapperClassName?: string;
	/** Props to pass to the tooltip. */
	tooltipProps?: TooltipComponentProps;
	/** If `true`, component will look more flat (applies only to `default` type). Useful for nested layer of controls. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

// SAFETY: This adapter preserves Tooltip's runtime props while exposing the children and wrapper props used here.
const TypedTooltip = Tooltip as (props: TooltipComponentProps & { children?: ReactNode; wrapperClassName?: string }) => ReactNode;

/**
 * A simple toggle button component.
 *
 * @component
 * @param {ToggleButtonProps} props - Component props.
 *
 * @returns {JSX.Element} The ToggleButton component.
 *
 * @example
 * const [selected, setSelected] = useState(false);
 *
 * <ToggleButton
 * 	selected={selected}
 * 	onChange={setSelected}
 * 	icon={myIcon}
 * />
 *
 * @example
 * <ToggleButton
 * 	selected={selected}
 * 	onChange={setSelected}
 * 	icon={myIcon}
 * >
 * 	My button
 * </ToggleButton>
 */
export const ToggleButton = (props: Prettify<ToggleButtonProps>) => {
	const {
		children,
		icon,
		size = 'default',
		type = 'default',
		disabled,
		className,
		tooltip: rawTooltip,
		selected,
		onChange,
		wrapperClassName,
		tooltipProps,
		flat,
		hidden,
		'aria-label': ariaLabel,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	let tooltip = rawTooltip;

	if (rawTooltip === true && isStringValue(ariaLabel) && ariaLabel.length > 0) {
		tooltip = ariaLabel;
	}

	const component = (
		<ReactAriaToggleButton
			isSelected={selected}
			onChange={onChange}
			isDisabled={disabled}
			className={clsx(
				componentClasses({
					disabled,
					selected,
					hasIcon: Boolean(icon),
					iconOnly: Boolean(icon) && !children,
					flat: Boolean(flat),
					size,
					type,
				}),
				className,
			)}
			{...other}
		>
			{icon}
			{children}
		</ReactAriaToggleButton>
	);

	if (!tooltip || tooltip === true) {
		return component;
	}

	return (
		<TypedTooltip
			text={tooltip}
			wrapperClassName={wrapperClassName}
			{...tooltipProps}
		>
			{component}
		</TypedTooltip>
	);
};
