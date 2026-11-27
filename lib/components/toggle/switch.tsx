import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { SwitchButton, SwitchField } from 'react-aria-components';
import type { Prettify } from '../../utilities/types';

const outsideClasses = cva(
	[
		'es:flex es:shrink-0 es:items-center',
		'es:rounded-full',
		'es:transition es:duration-300',
		'es:outline-offset-2 es:outline-color-900 es:group-focus-visible:outline-2 es:group-focus-visible:outline-solid es:forced-colors:outline-[Highlight]',
		'es:inset-ring',
	],
	{
		variants: {
			size: {
				small: 'es:h-12 es:w-20 es:p-2',
				medium: 'es:h-18 es:w-30 es:p-3',
				default: 'es:h-20 es:w-33 es:p-3',
			},
			checked: {
				false: null,
				true: null,
			},
			disabled: {
				false: null,
				true: null,
			},
		},
		compoundVariants: [
			{
				checked: false,
				disabled: false,
				class: [
					'es:bg-gray-100 es:inset-ring-transparent es:forced-colors:inset-ring-gray-500',
					'es:inset-shadow-[0_0_0_1px_var(--es-uic-gray-500),0_2px_0_light-dark(#fff,#fff6),0_-4px_2px_light-dark(oklch(30%_0_0/0.08),transparent),0_3px_2px_light-dark(transparent,#ffffff1a)] es:forced-colors:inset-shadow-none',
				],
			},
			{
				checked: true,
				disabled: false,
				class: [
					'es:bg-color-900',
					'es:inset-ring-transparent',
					'es:inset-shadow-[0_-1px_0_oklch(from_var(--es-uic-color-900)_45%_c_h),0_0_0_1px_var(--es-uic-color-900),0_2px_0_light-dark(#fff5,#fff8)] es:forced-colors:inset-shadow-none',
				],
			},
			{
				checked: false,
				disabled: true,
				class: ['es:bg-canvas es:inset-ring-gray-400'],
			},
			{
				checked: true,
				disabled: true,
				class: ['es:bg-gray-400 es:inset-ring-gray-400'],
			},
		],
		defaultVariants: {
			disabled: false,
			checked: false,
			size: 'default',
		},
	},
);

const thumbClasses = cva(
	[
		'es:block es:rounded-[50%] es:will-change-transform',
		'es:shrink-0',
		'es:no-webkit-highlight',
		'es:transition-[color,background-color,box-shadow,scale,translate,border-radius] es:duration-400 es:ease-spring-bouncy',
		'es:scale-[calc(var(--es-uic-switch-thumb-scale)*var(--es-uic-switch-thumb-stretch))_var(--es-uic-switch-thumb-scale)] es:[--es-uic-switch-thumb-stretch:1]',
	],
	{
		variants: {
			checked: {
				false: 'es:[--es-uic-switch-thumb-scale:0.9]',
				true: 'es:[--es-uic-switch-thumb-scale:1.1]',
			},
			size: {
				small: 'es:size-8',
				medium: 'es:size-12',
				default: 'es:size-14',
			},
			disabled: {
				false: 'es:motion-safe:group-pressed:rounded-[38%] es:motion-safe:group-pressed:[--es-uic-switch-thumb-stretch:1.2]',
				true: null,
			},
			indeterminate: {
				false: null,
				true: null,
			},
		},
		compoundVariants: [
			{
				checked: true,
				indeterminate: false,
				size: 'small',
				class: 'es:translate-x-8 es:rtl:-translate-x-8',
			},
			{
				checked: true,
				indeterminate: false,
				size: 'medium',
				class: 'es:translate-x-12 es:rtl:-translate-x-12',
			},
			{
				checked: true,
				indeterminate: false,
				size: 'default',
				class: 'es:translate-x-13 es:rtl:-translate-x-13',
			},
			{
				checked: false,
				indeterminate: true,
				size: 'small',
				class: 'es:translate-x-4 es:rtl:-translate-x-4',
			},
			{
				checked: false,
				indeterminate: true,
				size: 'medium',
				class: 'es:translate-x-6 es:rtl:-translate-x-6',
			},
			{
				checked: false,
				indeterminate: true,
				size: 'default',
				class: 'es:translate-x-7 es:rtl:-translate-x-7',
			},
			{
				checked: false,
				indeterminate: true,
				class: 'es:origin-center es:[--es-uic-switch-thumb-scale:1]',
			},
			{
				checked: false,
				indeterminate: false,
				class: 'es:origin-left es:rtl:origin-right',
			},
			{
				checked: true,
				indeterminate: false,
				class: 'es:origin-right es:rtl:origin-left',
			},
			{
				checked: true,
				indeterminate: true,
				class: 'es:origin-left es:rtl:origin-right',
			},
			{
				checked: false,
				disabled: false,
				class: 'es:bg-gray-900',
			},
			{
				checked: true,
				disabled: false,
				class: 'es:bg-color-100 es:shadow-xs es:ring-1 es:shadow-color-1600/20 es:ring-color-900',
			},
			{
				checked: false,
				disabled: true,
				class: ['es:bg-gray-500'],
			},
			{
				checked: true,
				disabled: true,
				class: ['es:bg-canvas'],
			},
		],
		defaultVariants: {
			disabled: false,
			checked: false,
			size: 'default',
		},
	},
);

type SwitchSize = NonNullable<VariantProps<typeof outsideClasses>['size']>;

type SwitchProps = Omit<
	Omit<ComponentPropsWithoutRef<typeof SwitchField>, 'style' | 'render'> &
		Pick<ComponentPropsWithoutRef<typeof SwitchButton>, 'style' | 'render' | 'onHoverStart' | 'onHoverChange' | 'onHoverEnd'>,
	'children' | 'className' | 'isDisabled' | 'isSelected' | 'onChange'
> & {
	/** Whether the switch is checked. */
	checked?: boolean;
	/** Function to call when the switch is toggled. */
	onChange?: (value: boolean) => void;
	/** Whether the switch is disabled. */
	disabled?: boolean;
	children?: ReactNode;
	/** Classes to pass to the switch. */
	className?: string;
	/** If `true`, the switch will render in an indeterminate state. */
	isIndeterminate?: boolean;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** The size of the switch. Defaults to `default`. */
	size?: SwitchSize;
};

/**
 * A toggle switch.
 *
 * @component
 * @param {SwitchProps} props - Component props.
 *
 * @returns {JSX.Element} The Switch component.
 *
 * @example
 * const [checked, setChecked] = useState(false);
 *
 * <Switch
 * 	checked={checked}
 * 	onChange={() => setChecked(!checked)}
 * />
 */
export const Switch = (props: Prettify<SwitchProps>) => {
	const {
		checked,
		onChange,
		disabled,
		id,
		children,
		className,
		isIndeterminate,
		flat,
		hidden,
		size = 'default',
		style,
		render,
		onHoverStart,
		onHoverChange,
		onHoverEnd,
		...rest
	} = props;

	if (hidden) {
		return null;
	}

	return (
		<SwitchField
			id={id}
			isDisabled={disabled}
			isSelected={checked ?? false}
			onChange={onChange}
			className='es:contents'
			{...rest}
		>
			<SwitchButton
				className='es:group es:flex es:items-center es:justify-between es:gap-10 es:any-focus:outline-hidden'
				style={style}
				render={render}
				onHoverStart={onHoverStart}
				onHoverChange={onHoverChange}
				onHoverEnd={onHoverEnd}
			>
				{children}

				<div className={clsx(outsideClasses({ checked: checked ?? false, disabled: Boolean(disabled), size }), !flat && !disabled && 'es:shadow-xs es:shadow-black/5', className)}>
					<div
						className={clsx(
							thumbClasses({ checked: checked ?? false, disabled: Boolean(disabled), indeterminate: Boolean(isIndeterminate), size }),
							!flat && !disabled && 'es:shadow-xs es:shadow-black/5',
						)}
					/>
				</div>
			</SwitchButton>
		</SwitchField>
	);
};
