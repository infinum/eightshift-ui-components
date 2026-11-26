import type { ReactNode } from 'react';
import { Icon } from '../../icons/internal';
import type { BaseControlProps } from '../base-control/base-control';
import { RichLabel } from '../rich-label/rich-label';

export type OptionValue = string | number | boolean | null | undefined;
export type IconValue = string | JSX.Element | null;

export type PickerOption = {
	label?: ReactNode;
	value: OptionValue;
	icon?: IconValue;
	ariaLabel?: string;
	subtitle?: ReactNode;
	disabled?: boolean;
};

export type PickerProps<Option extends PickerOption> = {
	value?: OptionValue;
	onChange: (value: OptionValue) => void;
	options: Option[];
	disabled?: boolean;
	hidden?: boolean;
	itemClassName?: string;
	noItemLabel?: boolean;
	noItemIcon?: boolean;
};

export type PickerFieldProps = Omit<BaseControlProps, 'children' | 'hidden'> & { 'aria-label'?: string };

export const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

export const getOptionKey = (value: OptionValue) => {
	if (value === null) {
		return 'null';
	}

	if (value === undefined) {
		return 'undefined';
	}

	return JSON.stringify([value]);
};

export const renderOptionIcon = (icon?: IconValue) => (icon ? <Icon icon={icon} /> : null);

export const renderOptionContent = (label?: ReactNode, subtitle?: ReactNode) => {
	if (!subtitle) {
		return label;
	}

	return (
		<RichLabel
			label={label}
			subtitle={subtitle}
			noColor
		/>
	);
};

export const getOptionAriaLabel = (ariaLabel?: string, label?: ReactNode) => ariaLabel ?? (isStringValue(label) ? label : undefined);
