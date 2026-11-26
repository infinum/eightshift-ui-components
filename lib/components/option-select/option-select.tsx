import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { Prettify } from '../../utilities/types';
import type { BaseControlProps } from '../base-control/base-control';
import type { ButtonGroup } from '../button/button';
import type { Menu, MenuItem, SubMenuItem } from '../menu/menu';
import { Buttons } from '../option-picker/buttons';
import { MenuItems, MenuPicker, Submenu } from '../option-picker/menu';
import { Radios, Segmented } from '../option-picker/radios';
import type { IconValue, OptionValue } from '../option-picker/shared';
import type { RadioButton, RadioButtonGroup } from '../radio/radio';
import type { ToggleButton } from '../toggle-button/toggle-button';

type OptionSelectType = 'toggleButtons' | 'toggleButtonsSplit' | 'radios' | 'radiosSegmented' | 'menu' | 'submenu' | 'standaloneMenuItems';
type OptionSeparator = boolean | 'above' | 'below';

type OptionItem = {
	label?: ReactNode;
	value: OptionValue;
	tooltip?: ReactNode;
	icon?: IconValue;
	endIcon?: IconValue;
	ariaLabel?: string;
	subtitle?: ReactNode;
	shortcut?: ReactNode;
	disabled?: boolean;
	separator?: OptionSeparator;
	sectionTitle?: ReactNode;
	sectionIcon?: IconValue;
	sectionSubtitle?: ReactNode;
	sectionEndIcon?: IconValue;
};

type WrapperProps = Partial<
	ComponentPropsWithoutRef<typeof ButtonGroup> &
		ComponentPropsWithoutRef<typeof RadioButtonGroup> &
		ComponentPropsWithoutRef<typeof Menu> &
		ComponentPropsWithoutRef<typeof SubMenuItem>
>;

type ItemProps = Partial<ComponentPropsWithoutRef<typeof ToggleButton> & ComponentPropsWithoutRef<typeof RadioButton> & ComponentPropsWithoutRef<typeof MenuItem>>;

type OptionSelectProps = Omit<BaseControlProps, 'children' | 'actions' | 'icon' | 'label' | 'subtitle'> & {
	/** Icon to display in the label. */
	icon?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Subtitle to display below the label. */
	subtitle?: ReactNode;
	/** Actions to show to the right of the label. */
	actions?: ReactNode;
	/** The currently selected value. */
	value?: OptionValue;
	/** Function to run when the selected value changes. */
	onChange: (value: OptionValue) => void;
	/** The list of options to choose from. */
	options: OptionItem[];
	/** If `true`, the option select component is disabled. */
	disabled?: boolean;
	/** If `true`, the options are displayed vertically. Not applicable to the `menu` type. */
	vertical?: boolean;
	/** Defaults to `toggleButtons`. `toggleButtonsSplit` is deprecated; use `OptionPicker.Buttons` with `design='split'`. Use `OptionPicker.Segmented` in place of `radiosSegmented`. */
	type?: OptionSelectType;
	/** Classes to pass to the main element wrapper. */
	className?: string;
	/** Classes to pass to each item. */
	itemClassName?: string;
	/** Props to pass to the wrapper. */
	wrapperProps?: WrapperProps;
	/** Props to pass to each item. */
	itemProps?: ItemProps;
	/** Whether the trigger label should be hidden. Applies only to the `menu` type. */
	noTriggerLabel?: boolean;
	/** Whether the trigger icon should be hidden. Applies only to the `menu` type. */
	noTriggerIcon?: boolean;
	/** If provided, overrides the default tooltip text. If there is no label, the value will still be shown within the tooltip. Applies only to the `menu` type. If `true` is set and an `aria-label` is provided, the tooltip will show the same text as the `aria-label`. */
	tooltip?: ReactNode;
	/** Whether the option label should be hidden. */
	noItemLabel?: boolean;
	/** Whether the option icon should be hidden. */
	noItemIcon?: boolean;
	children?: ReactNode;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	'aria-label'?: string;
};

/** @deprecated Use OptionPicker.Buttons, .Radios, .Menu, .Submenu, or .MenuItems instead. */
export const OptionSelect = ({ type = 'toggleButtons', vertical, wrapperProps, noTriggerLabel, noTriggerIcon, tooltip, children, ...props }: Prettify<OptionSelectProps>) => {
	switch (type) {
		case 'toggleButtons':
		case 'toggleButtonsSplit': {
			const design = type === 'toggleButtonsSplit' ? 'split' : 'segmented';
			return (
				<Buttons
					{...props}
					wrapperProps={wrapperProps}
					vertical={vertical}
					design={design}
				/>
			);
		}
		case 'radios':
			return (
				<Radios
					{...props}
					wrapperProps={wrapperProps}
					vertical={vertical}
				/>
			);
		case 'radiosSegmented':
			return (
				<Segmented
					{...props}
					wrapperProps={wrapperProps}
					vertical={vertical}
				/>
			);
		case 'menu':
			return (
				<MenuPicker
					{...props}
					wrapperProps={wrapperProps}
					noTriggerLabel={noTriggerLabel}
					noTriggerIcon={noTriggerIcon}
					tooltip={tooltip}
				>
					{children}
				</MenuPicker>
			);
		case 'submenu':
			return (
				<Submenu
					{...props}
					wrapperProps={wrapperProps}
					noTriggerLabel={noTriggerLabel}
					noTriggerIcon={noTriggerIcon}
				>
					{children}
				</Submenu>
			);
		case 'standaloneMenuItems':
			return <MenuItems {...props}>{children}</MenuItems>;
	}

	return null;
};
