import { __ } from '@wordpress/i18n';
import type { Prettify } from '../../utilities/types';
import { BaseControl } from '../base-control/base-control';
import { Checkbox } from '../checkbox/checkbox';
import { getOptionAriaLabel, getOptionKey, renderOptionIcon, type OptionValue, type PickerFieldProps, type PickerOption, type PickerProps } from './shared';

type CheckboxesProps<Value extends OptionValue> = Omit<PickerProps<PickerOption & { value: Value }>, 'value' | 'onChange'> &
	PickerFieldProps & {
		/** The currently selected option values. */
		value: readonly Value[];
		/** Called with the new selection. */
		onChange: (value: Value[]) => void;
		/** Show a checkbox that toggles all enabled options. */
		selectAll?: boolean;
		/** Overrides the default “Select all” label. */
		selectAllLabel?: string;
	};

/** Choose multiple options from a visible list of checkboxes. */
export const Checkboxes = <Value extends OptionValue>({
	value,
	onChange,
	options,
	disabled,
	hidden,
	itemClassName,
	noItemLabel,
	noItemIcon,
	selectAll,
	selectAllLabel = __('Select all', 'eightshift-ui-components'),
	'aria-label': ariaLabel,
	...fieldProps
}: Prettify<CheckboxesProps<Value>>) => {
	if (hidden) {
		return null;
	}

	const selected = new Set(value);
	const enabled = new Set(options.filter((option) => !option.disabled).map((option) => option.value));
	const allSelected = enabled.size > 0 && [...enabled].every((optionValue) => selected.has(optionValue));
	const someSelected = [...enabled].some((optionValue) => selected.has(optionValue));

	return (
		<BaseControl {...fieldProps}>
			<div
				role='group'
				aria-label={getOptionAriaLabel(ariaLabel, fieldProps.label)}
				className='es:flex es:flex-col es:gap-2'
			>
				{selectAll && (
					<Checkbox
						alignEnd
						label={selectAllLabel}
						checked={allSelected}
						indeterminate={someSelected && !allSelected}
						disabled={disabled || enabled.size === 0}
						onChange={(checked) => {
							if (checked) {
								onChange([...new Set([...value, ...enabled])]);
							} else {
								onChange(value.filter((optionValue) => !enabled.has(optionValue)));
							}
						}}
					/>
				)}
				{options.map((option) => (
					<Checkbox
						key={getOptionKey(option.value)}
						alignEnd
						label={!noItemLabel && option.label}
						subtitle={!noItemLabel && option.subtitle}
						icon={!noItemIcon && renderOptionIcon(option.icon)}
						aria-label={getOptionAriaLabel(option.ariaLabel, option.label)}
						className={itemClassName}
						checked={selected.has(option.value)}
						disabled={disabled || option.disabled}
						onChange={(checked) => {
							const next = new Set(value);
							if (checked) {
								next.add(option.value);
							} else {
								next.delete(option.value);
							}
							onChange([...next]);
						}}
					/>
				))}
			</div>
		</BaseControl>
	);
};
