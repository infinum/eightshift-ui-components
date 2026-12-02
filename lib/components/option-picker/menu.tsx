import { __ } from '@wordpress/i18n';
import { Fragment, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import type { Prettify } from '../../utilities/types';
import { BaseControl } from '../base-control/base-control';
import { Menu, MenuItem, MenuSeparator, SubMenuItem } from '../menu/menu';
import { RichLabel } from '../rich-label/rich-label';
import {
	getOptionAriaLabel,
	getOptionKey,
	isStringValue,
	renderOptionContent,
	renderOptionIcon,
	type IconValue,
	type PickerFieldProps,
	type PickerOption,
	type PickerProps,
} from './shared';

type MenuOption = PickerOption & {
	tooltip?: ReactNode;
	endIcon?: IconValue;
	shortcut?: ReactNode;
	separator?: boolean | 'above' | 'below';
	sectionTitle?: ReactNode;
	sectionIcon?: IconValue;
	sectionSubtitle?: ReactNode;
	sectionEndIcon?: IconValue;
};

type MenuItemsProps = PickerProps<MenuOption> & {
	itemProps?: Omit<ComponentPropsWithoutRef<typeof MenuItem>, 'children'>;
	children?: ReactNode;
};

type TriggerDisplayProps = {
	noTriggerLabel?: boolean;
	noTriggerIcon?: boolean;
};

type MenuPickerProps = MenuItemsProps &
	PickerFieldProps &
	TriggerDisplayProps & {
		/** Trigger tooltip. Pass true to use the provided aria-label. */
		tooltip?: ReactNode;
		wrapperProps?: Omit<ComponentPropsWithoutRef<typeof Menu>, 'children'>;
	};

type SubmenuProps = MenuItemsProps &
	TriggerDisplayProps & {
		icon?: ReactNode;
		label?: ReactNode;
		/** Pass true to show the selected option's label as the subtitle. */
		subtitle?: ReactNode;
		wrapperProps?: Partial<Omit<ComponentPropsWithoutRef<typeof SubMenuItem>, 'children'>>;
	};

const getNotSetLabel = () => <span className='es:leading-12 es:opacity-50'>{__('Not set', 'eightshift-ui-components')}</span>;

const getTriggerIcon = (currentItem: MenuOption | undefined, icon: ReactNode, noTriggerLabel?: boolean, noTriggerIcon?: boolean) => {
	if (noTriggerIcon) {
		return null;
	}

	if (currentItem) {
		return renderOptionIcon(currentItem.icon);
	}

	return noTriggerLabel ? getNotSetLabel() : icon;
};

const renderMenuOptions = ({ options, value, onChange, disabled, itemClassName, noItemIcon, noItemLabel, itemProps }: MenuItemsProps) =>
	options.map(
		({
			label: optionLabel,
			value: optionValue,
			icon: optionIcon,
			endIcon: optionEndIcon,
			ariaLabel: optionAriaLabel,
			subtitle: optionSubtitle,
			separator: optionHasSeparator,
			sectionTitle: optionSectionTitle,
			sectionIcon: optionSectionIcon,
			sectionSubtitle: optionSectionSubtitle,
			sectionEndIcon: optionSectionEndIcon,
			shortcut: optionShortcut,
			disabled: optionDisabled,
		}) => (
			<Fragment key={getOptionKey(optionValue)}>
				{optionHasSeparator === true || optionHasSeparator === 'above' ? <MenuSeparator /> : null}
				{optionSectionTitle ? (
					<MenuItem
						icon={renderOptionIcon(optionSectionIcon)}
						endIcon={renderOptionIcon(optionSectionEndIcon)}
						subtitle={optionSectionSubtitle}
						disabled
					>
						{optionSectionTitle}
					</MenuItem>
				) : null}
				<MenuItem
					selected={value === optionValue}
					disabled={optionDisabled || disabled}
					className={itemClassName}
					icon={!noItemIcon ? renderOptionIcon(optionIcon) : null}
					endIcon={!noItemIcon ? renderOptionIcon(optionEndIcon) : null}
					aria-label={getOptionAriaLabel(optionAriaLabel, optionLabel)}
					onClick={() => onChange(optionValue)}
					shortcut={optionShortcut}
					{...itemProps}
				>
					{!noItemLabel && renderOptionContent(optionLabel, optionSubtitle)}
				</MenuItem>
				{optionHasSeparator === 'below' ? <MenuSeparator /> : null}
			</Fragment>
		),
	);

/** Render selectable items inside an existing menu without adding a trigger. */
export const MenuItems = (props: Prettify<MenuItemsProps>) => {
	if (props.hidden) {
		return null;
	}

	return (
		<>
			{renderMenuOptions(props)}
			{props.children}
		</>
	);
};

/** Choose one option from a submenu inside an existing menu. */
export const Submenu = ({ hidden, icon, label, subtitle, noTriggerLabel, noTriggerIcon, wrapperProps, children, ...items }: Prettify<SubmenuProps>) => {
	if (hidden) {
		return null;
	}

	const currentItem = items.options.find(({ value }) => value === items.value);
	const resolvedTriggerLabel = noTriggerLabel ? null : (label ?? (isStringValue(currentItem?.label) ? currentItem.label : undefined) ?? getNotSetLabel());
	const resolvedTriggerIcon = getTriggerIcon(currentItem, icon, noTriggerLabel, noTriggerIcon);

	return (
		<SubMenuItem
			trigger={
				<MenuItem icon={resolvedTriggerIcon}>
					<RichLabel
						label={resolvedTriggerLabel}
						subtitle={subtitle === true ? currentItem?.label : subtitle}
						noColor
					/>
				</MenuItem>
			}
			{...wrapperProps}
		>
			{renderMenuOptions(items)}
			{children}
		</SubMenuItem>
	);
};

/** Choose one option from a menu with its own trigger. */
export const MenuPicker = ({
	hidden,
	label,
	icon,
	noTriggerLabel,
	noTriggerIcon,
	tooltip: rawTooltip,
	wrapperProps,
	children,
	'aria-label': ariaLabel,
	value,
	options,
	onChange,
	disabled,
	itemClassName,
	noItemIcon,
	noItemLabel,
	itemProps,
	...fieldProps
}: Prettify<MenuPickerProps>) => {
	if (hidden) {
		return null;
	}

	const tooltip = rawTooltip === true && ariaLabel?.length ? ariaLabel : rawTooltip;
	const currentItem = options.find(({ value: optionValue }) => optionValue === value);
	const notSetLabel = getNotSetLabel();
	const resolvedMenuTriggerLabel = noTriggerLabel ? null : (currentItem?.label ?? label ?? notSetLabel);
	const resolvedTriggerIcon = getTriggerIcon(currentItem, icon, noTriggerLabel, noTriggerIcon);
	const items = { value, options, onChange, disabled, itemClassName, noItemIcon, noItemLabel, itemProps };

	return (
		<BaseControl
			label={label}
			icon={icon}
			{...fieldProps}
		>
			<Menu
				triggerLabel={currentItem ? resolvedMenuTriggerLabel : notSetLabel}
				triggerIcon={currentItem ? resolvedTriggerIcon : undefined}
				tooltip={
					noTriggerLabel ? (
						<RichLabel
							label={tooltip || currentItem?.tooltip || currentItem?.label}
							subtitle={tooltip ? currentItem?.tooltip || currentItem?.label : undefined}
							noColor
						/>
					) : (
						tooltip
					)
				}
				keepOpen
				aria-label={ariaLabel ?? (isStringValue(label) ? label : undefined) ?? (isStringValue(tooltip) ? tooltip : undefined) ?? __('Menu', 'eightshift-ui-components')}
				{...wrapperProps}
				triggerProps={{
					'aria-label':
						ariaLabel ??
						(noTriggerLabel
							? ((isStringValue(label) ? label : undefined) ??
								(isStringValue(tooltip) ? tooltip : undefined) ??
								(isStringValue(currentItem?.label) ? currentItem.label : undefined))
							: undefined),
					...wrapperProps?.triggerProps,
				}}
			>
				{renderMenuOptions(items)}
				{children}
			</Menu>
		</BaseControl>
	);
};
