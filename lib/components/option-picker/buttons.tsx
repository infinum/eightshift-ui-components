import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { Prettify } from '../../utilities/types';
import { BaseControl } from '../base-control/base-control';
import { ButtonGroup } from '../button/button';
import { ToggleButton } from '../toggle-button/toggle-button';
import { getOptionAriaLabel, getOptionKey, isStringValue, renderOptionContent, renderOptionIcon, type PickerFieldProps, type PickerOption, type PickerProps } from './shared';

type ButtonGroupProps = ComponentPropsWithoutRef<typeof ButtonGroup>;
type ButtonOption = PickerOption & { tooltip?: ReactNode };
type ButtonsProps = PickerProps<ButtonOption> &
	PickerFieldProps & {
		/** Display the buttons vertically instead of horizontally. */
		vertical?: boolean;
		/** Button grouping style. Defaults to segmented. */
		design?: ButtonGroupProps['type'];
		wrapperProps?: Omit<ButtonGroupProps, 'children' | 'vertical' | 'type'>;
		itemProps?: Partial<Omit<ComponentPropsWithoutRef<typeof ToggleButton>, 'children'>>;
	};

const isBooleanValue = <T,>(value: T): value is T & boolean => Object.prototype.toString.call(value) === '[object Boolean]';

/** Choose one option using toggle buttons. */
export const Buttons = ({
	value,
	onChange,
	options,
	disabled,
	hidden,
	vertical,
	design = 'segmented',
	itemClassName,
	wrapperProps,
	itemProps,
	noItemLabel,
	noItemIcon,
	'aria-label': ariaLabel,
	...fieldProps
}: Prettify<ButtonsProps>) => {
	if (hidden) {
		return null;
	}

	const getToggleTooltip = (optionTooltip?: ReactNode, optionAriaLabel?: string, optionLabel?: ReactNode) => {
		if (isStringValue(optionTooltip) || isBooleanValue(optionTooltip)) {
			return optionTooltip;
		}

		if (optionAriaLabel) {
			return optionAriaLabel;
		}

		if (noItemLabel && isStringValue(optionLabel)) {
			return optionLabel;
		}

		return undefined;
	};

	return (
		<BaseControl {...fieldProps}>
			<ButtonGroup
				vertical={vertical}
				aria-label={fieldProps.label !== undefined ? undefined : ariaLabel}
				type={design}
				{...wrapperProps}
			>
				{options.map(
					({
						label: optionLabel,
						value: optionValue,
						icon: optionIcon,
						tooltip: optionTooltip,
						ariaLabel: optionAriaLabel,
						subtitle: optionSubtitle,
						disabled: optionDisabled,
					}) => (
						<ToggleButton
							key={getOptionKey(optionValue)}
							type='secondary'
							selected={optionValue === value}
							onChange={() => onChange(optionValue)}
							disabled={optionDisabled || disabled}
							className={itemClassName}
							icon={!noItemIcon ? renderOptionIcon(optionIcon) : null}
							tooltip={getToggleTooltip(optionTooltip, optionAriaLabel, optionLabel)}
							aria-label={getOptionAriaLabel(optionAriaLabel, optionLabel)}
							{...itemProps}
						>
							{!noItemLabel && renderOptionContent(optionLabel, optionSubtitle)}
						</ToggleButton>
					),
				)}
			</ButtonGroup>
		</BaseControl>
	);
};
