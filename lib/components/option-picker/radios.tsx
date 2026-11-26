import type { ComponentPropsWithoutRef } from 'react';
import type { Prettify } from '../../utilities/types';
import { BaseControl } from '../base-control/base-control';
import { RadioButton, RadioButtonGroup } from '../radio/radio';
import { getOptionAriaLabel, getOptionKey, renderOptionIcon, type PickerFieldProps, type PickerOption, type PickerProps } from './shared';

type RadioGroupProps = ComponentPropsWithoutRef<typeof RadioButtonGroup>;
type RadiosProps = PickerProps<PickerOption> &
	PickerFieldProps & {
		/** Display the radios vertically instead of horizontally. */
		vertical?: boolean;
		/** @deprecated Use `OptionPicker.Segmented` for segmented radios. */
		design?: RadioGroupProps['design'];
		wrapperProps?: Omit<RadioGroupProps, 'children' | 'orientation' | 'design' | 'value' | 'onChange'>;
		itemProps?: Omit<ComponentPropsWithoutRef<typeof RadioButton>, 'value'>;
	};

/** Choose one option using radio buttons. */
export const Radios = ({
	value,
	onChange,
	options,
	disabled,
	hidden,
	vertical,
	design = 'default',
	itemClassName,
	wrapperProps,
	itemProps,
	noItemLabel,
	noItemIcon,
	'aria-label': ariaLabel,
	...fieldProps
}: Prettify<RadiosProps>) => {
	if (hidden) {
		return null;
	}

	const currentItem = options.find(({ value: optionValue }) => optionValue === value);

	return (
		<BaseControl {...fieldProps}>
			<RadioButtonGroup
				orientation={vertical ? 'vertical' : 'horizontal'}
				onChange={(nextValue) => {
					const nextItem = options.find(({ value: optionValue }) => getOptionKey(optionValue) === nextValue);

					if (nextItem) {
						onChange(nextItem.value);
					}
				}}
				design={design}
				aria-label={fieldProps.label !== undefined ? undefined : ariaLabel}
				value={currentItem ? getOptionKey(currentItem.value) : undefined}
				{...wrapperProps}
			>
				{options.map(({ label: optionLabel, value: optionValue, icon: optionIcon, ariaLabel: optionAriaLabel, subtitle: optionSubtitle, disabled: optionDisabled }) => (
					<RadioButton
						key={getOptionKey(optionValue)}
						value={getOptionKey(optionValue)}
						disabled={optionDisabled || disabled}
						className={itemClassName}
						subtitle={!noItemLabel ? optionSubtitle : undefined}
						icon={!noItemIcon ? renderOptionIcon(optionIcon) : null}
						aria-label={getOptionAriaLabel(optionAriaLabel, optionLabel)}
						label={!noItemLabel ? optionLabel : undefined}
						{...itemProps}
					/>
				))}
			</RadioButtonGroup>
		</BaseControl>
	);
};

/** Choose one option using a segmented radio group. */
export const Segmented = (props: Prettify<Omit<RadiosProps, 'design'>>) => (
	<Radios
		{...props}
		design='segmented'
	/>
);
