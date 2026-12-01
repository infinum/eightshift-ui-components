import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Group, Input, Label, NumberField } from 'react-aria-components';
import { chevronDown, chevronUp } from '../../icons/internal';
import { BaseControl, type BaseControlProps } from '../base-control/base-control';
import { Button, ButtonGroup } from '../button/button';
import type { Prettify } from '../../utilities/types';
import { fieldDisabled, fieldFocus, fieldPlaceholder, fieldSizes, fieldSurface } from '../input-field/styles';

const inputClass = cva(
	[fieldSurface, fieldFocus, 'es:group es:flex es:w-fit es:items-center es:text-13 es:has-aria-invalid:[--es-uic-field-invalid-ring:var(--es-uic-status-red-700)]'],
	{
		variants: {
			size: fieldSizes,
			disabled: { false: null, true: fieldDisabled },
		},
		defaultVariants: { disabled: false, size: 'default' },
	},
);

type InputSize = NonNullable<VariantProps<typeof inputClass>['size']>;

type SharedNumberFieldProps = Omit<
	ComponentPropsWithoutRef<typeof NumberField>,
	'children' | 'value' | 'defaultValue' | 'onChange' | 'isDisabled' | 'isReadOnly' | 'minValue' | 'maxValue' | 'step'
>;

type NumberPickerProps = SharedNumberFieldProps &
	Omit<BaseControlProps, 'actions'> & {
		/** The current value of the number picker. */
		value?: number;
		/** Function to run when the value changes. */
		onChange?: (value: number) => void;
		/** The minimum value of the number picker. Defaults to `0`. */
		min?: number;
		/** The maximum value of the number picker. */
		max?: number;
		/** The step value of the number picker. Defaults to `1`. */
		step?: number;
		/** If `true`, the number picker is read-only. */
		readOnly?: boolean;
		/** If `true`, the number picker is disabled. */
		disabled?: boolean;
		/** Placeholder text to display in the number picker. */
		placeholder?: string;
		/** Element to display to the left of the number picker. */
		prefix?: ReactNode;
		/** Element to display to the right of the number picker. */
		suffix?: ReactNode;
		/** If passed, sets the width of the input field to the provided number of characters. Useful if you have e.g. value from 1 to 1000, but you don't want the input field to change size when on lower values. Defaults to `null`. */
		fixedWidth?: number | null;
		children?: ReactNode;
		/** If `true`, the number picker is displayed inline. */
		inline?: boolean;
		/** If `true`, the number picker does not change value when scrolling. Defaults to `false`. */
		noScrollToChange?: boolean;
		/** Hide the increment and decrement buttons without disabling keyboard stepping. */
		hideStepper?: boolean;
		/** Determines the input field size. Defaults to `'default'`. */
		size?: InputSize;
		className?: string;
		/** If `true`, the component is not rendered. */
		hidden?: boolean;
	};

/**
 * A number picker component.
 *
 * @component
 * @param {NumberPickerProps} props - Component props.
 *
 * @returns {JSX.Element} The NumberPicker component.
 *
 * @example
 * <NumberPicker
 * 	value={value}
 * 	onChange={setValue}
 * />
 */
export const NumberPicker = (props: Prettify<NumberPickerProps>) => {
	const {
		value,
		onChange,
		min = 0,
		max,
		step = 1,
		label,
		icon,
		subtitle,
		help,
		readOnly,
		disabled,
		placeholder,
		prefix,
		fixedWidth = null,
		suffix,
		children,
		inline,
		noScrollToChange = false,
		hideStepper,
		size = 'default',
		className,
		hidden,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	const inputWidth: CSSProperties['width'] = fixedWidth
		? `calc(${fixedWidth}ch + 2px)`
		: `calc(${min < 0 ? '1ch + ' : '0.75ch + '}${Math.max((max ?? 1000).toString().length, (placeholder ?? '').length)} * 1ch)`;

	return (
		<NumberField
			value={value}
			onChange={onChange}
			isDisabled={disabled}
			isReadOnly={readOnly}
			minValue={min}
			maxValue={max}
			step={step}
			isWheelDisabled={noScrollToChange}
			{...other}
		>
			<BaseControl
				labelAs={Label}
				icon={icon}
				label={label}
				subtitle={subtitle}
				help={help}
				inline={inline}
			>
				<div className='es:flex es:gap-4'>
					<Group className={clsx(inputClass({ disabled, size }), className)}>
						{prefix ? (
							<span
								slot='prefix'
								className='es:me-4 es:font-normal es:text-current/65 es:select-none es:font-roundness-100 es:group-focus-within:text-gray-900'
							>
								{prefix}
							</span>
						) : null}

						<Input
							className={clsx(
								fieldPlaceholder,
								'es:border-none! es:bg-transparent es:p-px! es:text-13! es:font-normal es:text-inherit es:shadow-none! es:font-roundness-100 es:placeholder-shown:font-normal es:placeholder-shown:font-roundness-0 es:any-focus:outline-hidden!',
							)}
							placeholder={placeholder}
							style={{ width: inputWidth }}
						/>

						<ButtonGroup
							className={clsx(
								'es:pointer-events-none es:invisible es:w-0 es:shrink-0 es:items-end es:gap-0! es:overflow-clip es:opacity-0',
								'es:motion-safe:transition-[width,opacity,visibility] es:motion-safe:duration-200 es:motion-safe:ease-in-out',
								'es:group-focus-within:pointer-events-auto es:group-focus-within:visible es:group-focus-within:w-18 es:group-focus-within:opacity-100',
								'es:group-hover:pointer-events-auto es:group-hover:visible es:group-hover:w-18 es:group-hover:opacity-100',
							)}
							hidden={hideStepper || disabled || readOnly}
							vertical
						>
							<Button
								type='ghost'
								className={clsx(
									'es:col-start-4 es:w-16 es:text-current/80 es:group-focus-within:text-gray-900 es:disabled:opacity-40 es:icon:size-10! es:icon:stroke-2',
									size === 'small' ? 'es:h-12' : 'es:h-14',
								)}
								slot='increment'
								icon={chevronUp}
							/>
							<Button
								type='ghost'
								className={clsx(
									'es:col-start-4 es:w-16 es:text-current/80 es:group-focus-within:text-gray-900 es:disabled:opacity-40 es:icon:size-10! es:icon:stroke-2',
									size === 'small' ? 'es:h-12' : 'es:h-14',
								)}
								slot='decrement'
								icon={chevronDown}
							/>
						</ButtonGroup>

						{suffix ? (
							<span
								slot='suffix'
								className='es:ms-4 es:font-normal es:text-current/60 es:select-none es:font-roundness-100 es:group-focus-within:text-gray-900'
							>
								{suffix}
							</span>
						) : null}
					</Group>

					{children}
				</div>
			</BaseControl>
		</NumberField>
	);
};
