import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { CheckboxButton, CheckboxField } from 'react-aria-components';
import { check } from '../../icons/internal';
import { AnimatedVisibility } from '../animated-visibility/animated-visibility';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

const checkboxClasses = cva(
	[
		'es:size-5 es:shrink-0',
		'es:grid es:grid-cols-1 es:grid-rows-1 es:place-items-center',
		'es:*:col-start-1 es:*:row-start-1',
		'es:rounded-sm',
		'es:transition-plus es:duration-300 es:ease-spring-smooth',
		'es:inset-ring',
		'es:any-focus:outline-hidden',
		'es:group-focus-visible:ring-2 es:group-focus-visible:ring-color-900/30',
	],
	{
		variants: {
			disabled: {
				true: 'es:cursor-not-allowed',
				false: 'es:bg-linear-to-b es:from-25% es:inset-shadow-xs',
			},
			flat: {
				true: null,
				false: null,
			},
			active: {
				true: null,
				false: null,
			},
			indeterminate: {
				true: null,
				false: null,
			},
			checked: {
				true: null,
				false: null,
			},
		},
		compoundVariants: [
			{ flat: false, disabled: false, class: 'es:shadow-xs es:shadow-black/5' },
			{
				active: false,
				disabled: false,
				class: [
					'es:bg-gray-100 es:inset-ring-gray-400/80',
					'es:from-black/1 es:to-black/5',
					'es:hover:bg-gray-200 es:hover:inset-ring-gray-400/60',
					'es:inset-shadow-white/50',
					'es:group-focus-visible:inset-ring-color-900',
				],
			},
			{
				active: true,
				disabled: false,
				class: [
					'es:bg-color-1000 es:text-on-accent es:inset-ring-color-1200/5',
					'es:from-color-100/10 es:to-color-100/2',
					'es:inset-shadow-color-100/35',
					'es:group-focus-visible:inset-ring-color-1600',
				],
			},
			{
				active: true,
				disabled: true,
				class: ['es:bg-gray-500 es:text-on-accent es:inset-ring-gray-500'],
			},
			{
				active: false,
				disabled: true,
				class: ['es:bg-canvas es:text-gray-100 es:inset-ring-gray-400', 'es:bg-linear-to-b es:from-gray-1200/0 es:to-gray-1200/3'],
			},
		],
		defaultVariants: {
			flat: false,
			active: false,
			indeterminate: false,
			checked: false,
			disabled: false,
		},
	},
);

type CheckboxProps = Omit<
	Omit<ComponentPropsWithoutRef<typeof CheckboxField>, 'style' | 'render'> &
		Pick<ComponentPropsWithoutRef<typeof CheckboxButton>, 'style' | 'render' | 'onHoverStart' | 'onHoverChange' | 'onHoverEnd'>,
	'children' | 'className' | 'isDisabled' | 'isReadOnly' | 'isIndeterminate' | 'isSelected' | 'onChange'
> & {
	/** The checkbox icon. */
	icon?: ReactNode;
	/** The checkbox label. */
	label?: ReactNode;
	/** The checkbox subtitle. */
	subtitle?: ReactNode;
	/** Whether the checkbox is checked. */
	checked?: boolean;
	/** Whether the checkbox is disabled. */
	disabled?: boolean;
	/** Whether the checkbox is read-only. */
	readOnly?: boolean;
	/** Whether the checkbox is in an indeterminate state. */
	indeterminate?: boolean;
	/** The function to call when the checkbox is changed. */
	onChange?: (value: boolean) => void;
	/** Additional classes to add to the checkbox container. */
	className?: string;
	/** Additional classes to add to the label container. */
	labelClassName?: string;
	/** Whether the label should be aligned to the end. */
	alignEnd?: boolean;
	/** If `true`, the subtitle is shown after the label instead of below it. */
	inlineSubtitle?: boolean;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	children?: ReactNode;
};

/**
 * A simple checkbox.
 *
 * @component
 * @param {CheckboxProps} props - Component props.
 *
 * @returns {JSX.Element} The Checkbox component.
 *
 * @example
 * <Checkbox
 * 	label='My label'
 * 	checked={myValue}
 * 	onChange={(value) => setMyValue(value)}
 * />
 */
export const Checkbox = (props: Prettify<CheckboxProps>) => {
	const {
		icon,
		label,
		subtitle,
		checked,
		disabled,
		readOnly,
		indeterminate,
		onChange,
		className,
		labelClassName,
		inlineSubtitle,
		flat,
		alignEnd,
		children,
		hidden,
		style,
		render,
		onHoverStart,
		onHoverChange,
		onHoverEnd,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	return (
		<CheckboxField
			isDisabled={disabled}
			isIndeterminate={indeterminate}
			isReadOnly={readOnly}
			isSelected={checked ?? false}
			onChange={onChange}
			className='es:contents'
			{...other}
		>
			<CheckboxButton
				className={clsx('es:group es:flex es:w-fill es:items-center es:gap-2', className)}
				style={style}
				render={render}
				onHoverStart={onHoverStart}
				onHoverChange={onHoverChange}
				onHoverEnd={onHoverEnd}
			>
				{!alignEnd && (label || subtitle) && (
					<RichLabel
						icon={icon}
						label={label}
						subtitle={subtitle}
						className={labelClassName}
						inlineSubtitle={inlineSubtitle}
						fullSizeSubtitle
						fullWidth
						noColor
					/>
				)}
				<div
					className={checkboxClasses({
						active: checked || indeterminate,
						indeterminate,
						checked,
						disabled,
						flat,
					})}
				>
					<AnimatedVisibility
						transition='scaleRotateFade'
						visible={Boolean(indeterminate)}
						className='es:transition-none'
					>
						<div className={clsx('es:h-0.5 es:w-3 es:rounded-full es:bg-on-accent', !disabled && 'es:shadow-xs es:shadow-color-1600/30')} />
					</AnimatedVisibility>

					<AnimatedVisibility
						transition='scaleRotateFade'
						visible={!indeterminate && Boolean(checked)}
						className={clsx('es:transition-none es:icon:size-3.5 es:icon:stroke-[2.5]', !disabled && 'es:icon:drop-shadow-xs es:icon:drop-shadow-color-1600/30')}
						noInitial
					>
						{check}
					</AnimatedVisibility>
				</div>

				{alignEnd && (label || subtitle) && (
					<RichLabel
						icon={icon}
						label={label}
						subtitle={subtitle}
						className={clsx(subtitle && 'es:mt-1.25', labelClassName)}
						inlineSubtitle={inlineSubtitle}
						fullSizeSubtitle
						noColor
					/>
				)}

				{!(icon || label || subtitle) && children}
			</CheckboxButton>
		</CheckboxField>
	);
};
