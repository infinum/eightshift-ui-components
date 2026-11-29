import { __ } from '@wordpress/i18n';
import clsx from 'clsx';
import {
	Autocomplete,
	Button,
	Collection,
	Header,
	Input,
	Label,
	ListBox,
	ListBoxSection,
	Popover,
	SearchField,
	Select as ReactAriaSelect,
	SelectValue,
	useFilter,
	type Key,
	type SelectProps as ReactAriaSelectProps,
} from 'react-aria-components';
import { cloneElement, isValidElement, useMemo, useRef, useState, type CSSProperties, type JSX, type ReactElement, type ReactNode } from 'react';

import { Icon, dropdownCaret, searchEmpty } from '../../icons/internal';
import { BaseControl } from '../base-control/base-control';
import { SearchFieldClearButton } from '../input-field/input-clear-button';
import { RichLabel } from '../rich-label/rich-label';
import { SelectedItemsPopover } from './selected-items-popover';
import { getGroupedOptions, getOptionKey, isSelectOption, isStringValue, MultiSelectSummary, OptionItemBase, SelectClearButton, type Primitive } from './shared';
import { searchableSelectListClass, selectButtonClass, selectControlClass, selectListClass, selectPopoverClass, selectSearchClass } from './styles';
import type { Prettify } from '../../utilities/types';

type IconValue = string | JSX.Element | null;
type SelectSize = 'small' | 'medium' | 'default' | 'large';

type SelectOption = {
	label: string;
	value: Primitive;
	metadata?: object | null;
	subtitle?: ReactNode;
	icon?: IconValue;
	className?: string;
};

type GroupValueMapping = object;

type MultiSelectValueType = SelectOption[] | Primitive[] | '' | null;

type MultiSelectProps = Omit<
	ReactAriaSelectProps<SelectOption, 'multiple'>,
	'children' | 'className' | 'isDisabled' | 'selectedKey' | 'defaultSelectedKey' | 'onSelectionChange' | 'items' | 'placeholder' | 'selectionMode'
> & {
	/** Icon of the component. */
	icon?: ReactNode;
	/** Help text of the component. */
	help?: ReactNode;
	/** Label of the component. */
	label?: ReactNode;
	/** Whether the Select menu is displayed inline with the label, to the right. */
	inline?: boolean;
	/** Actions to show to the right of the label. */
	actions?: ReactNode;
	/** Action to show beside the label, including when inline. Takes precedence over `actions`. */
	action?: ReactNode;
	/** Subtitle of the component. */
	subtitle?: ReactNode;
	/** Options to display in the select. `[{ label: string, value: string }]`. */
	options: SelectOption[];
	/** Current value of the select. */
	value: MultiSelectValueType;
	/** Function to call when the value changes. */
	onChange: (value: MultiSelectValueType) => void;
	/** If `true`, instead of using a `{label: '', value: ''}` value type, primitives are used (just the values). Defaults to `false`. */
	simpleValue?: boolean;
	/** If provided, the options will be grouped by this key. */
	groupKey?: string;
	/** If provided, the group headers will be mapped to these labels/icons. */
	groupValueMapping?: GroupValueMapping;
	/** Whether the select is clearable. Defaults to `false`. */
	clearable?: boolean;
	/** Whether the select is disabled. Defaults to `false`. */
	disabled?: boolean;
	/** Placeholder text to show when no value is selected. Defaults to `Select...`. */
	placeholder?: string;
	/** If provided, replaces the default item in the dropdown menu (react-select's `components.Option`). */
	customMenuOption?: (item: SelectOption) => ReactNode;
	/** If provided, replaces the default current value display of each selected item (react-select's `components.MultiValue`). */
	customValueDisplay?: (item: SelectOption | null) => ReactNode;
	/** If provided, replaces the default dropdown arrow indicator. */
	customDropdownArrow?: ReactNode;
	/** Classes to pass to the select menu. */
	className?: string;
	/** If `true`, the select menu will not have a minimum width. Defaults to `false`. */
	noMinWidth?: boolean;
	/** If `true`, the menu will allow searching through the options. */
	searchable?: boolean;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** If `true`, the option for reordering selected items is disabled. */
	noReorder?: boolean;
	/** Sets the size of the input field. Defaults to `default`. */
	size?: SelectSize;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const getSearchableText = (content?: ReactNode) => {
	if (isStringValue(content)) {
		return content;
	}

	return '';
};

const getPopoverStyle = (triggerElement: HTMLDivElement | null) =>
	// SAFETY: React CSSProperties supports custom properties consumed by the select stylesheet.
	({
		'--select-width': triggerElement ? `${triggerElement.offsetWidth}px` : 'var(--trigger-width)',
	}) as CSSProperties;

const getSelectedKeys = (value: MultiSelectValueType) => {
	if (!Array.isArray(value)) {
		return [];
	}

	return value.map((item) => (isSelectOption(item) ? getOptionKey(item.value) : getOptionKey(item)));
};

const getCurrentValue = (value: MultiSelectValueType, simpleValue: boolean, options: SelectOption[]) => {
	if (!Array.isArray(value)) {
		return [];
	}

	if (!simpleValue) {
		return value.filter((item): item is SelectOption => isSelectOption(item));
	}

	return value
		.map((item) => {
			const itemValue = isSelectOption(item) ? item.value : item;

			return options.find((option) => getOptionKey(option.value) === getOptionKey(itemValue));
		})
		.filter((item): item is SelectOption => Boolean(item));
};

const getOptionIcon = (icon?: IconValue): ReactElement | undefined => {
	if (!icon) {
		return undefined;
	}

	return isStringValue(icon) ? <Icon icon={icon} /> : icon;
};

/**
 * Multi-select menu.
 *
 * @component
 * @param {MultiSelectProps} props - Component props.
 *
 * @returns {JSX.Element} The MultiSelect component.
 *
 * @example
 * const [value, setValue] = useState(null);
 *
 * const options = [
 * 	{ label: 'Option 1', value: 'option-1' },
 * 	{ label: 'Option 2', value: 'option-2' },
 * 	{ label: 'Option 3', value: 'option-3' },
 * ];
 *
 * <MultiSelect
 * 	label='Select items'
 * 	options={options}
 * 	value={value}
 * 	onChange={setValue}
 * />
 */
export const MultiSelect = (props: Prettify<MultiSelectProps>) => {
	const {
		icon,
		help,
		label,
		inline,
		action,
		actions,
		subtitle,
		value,
		onChange,
		options,
		simpleValue = false,
		groupKey,
		groupValueMapping,
		disabled = false,
		clearable = false,
		placeholder = __('Select...', 'eightshift-ui-components'),
		customMenuOption,
		customValueDisplay,
		customDropdownArrow,
		className,
		flat,
		size = 'default',
		noMinWidth = false,
		noReorder,
		searchable,
		hidden,
		...rest
	} = props;

	const ref = useRef<HTMLDivElement>(null);
	const [searchTerm, setSearchTerm] = useState('');
	const { contains } = useFilter({ sensitivity: 'base' });

	const filteredOptions = useMemo(() => {
		if (!searchable || searchTerm.length === 0) {
			return options;
		}

		return options.filter((item) => contains(getSearchableText(item.label), searchTerm) || contains(getSearchableText(item.subtitle), searchTerm));
	}, [contains, options, searchable, searchTerm]);

	const groupedOptions = useMemo(() => getGroupedOptions(filteredOptions, groupKey, groupValueMapping), [filteredOptions, groupKey, groupValueMapping]);
	const currentValue = getCurrentValue(value, simpleValue, options);
	const currentValueKeys = getSelectedKeys(value);

	const renderItem = (item: SelectOption) => {
		const itemIcon = item.icon ?? null;

		return (
			<OptionItemBase
				id={getOptionKey(item.value)}
				className={item.className}
				selectIndicator
				value={item}
			>
				{customMenuOption ? customMenuOption(item) : null}

				{!customMenuOption ? (
					<RichLabel
						icon={itemIcon ? <Icon icon={itemIcon} /> : null}
						label={item.label}
						subtitle={item.subtitle}
						labelClassName='es:leading-16'
						subtitleClassName='es:-mt-px es:text-xs/14'
						fullSizeSubtitle
						noColor
					/>
				) : null}
			</OptionItemBase>
		);
	};

	const handleSelectionChange = (selected: Key[] | null | undefined) => {
		if (selected === null || selected === undefined) {
			onChange(null);

			return;
		}

		const selectedKeys = selected.filter((item): item is string => isStringValue(item));

		if (selectedKeys.length === 0) {
			onChange(simpleValue ? '' : []);

			return;
		}

		if (simpleValue) {
			const selectedValues = selectedKeys
				.map((selectedKey) => options.find((candidate) => getOptionKey(candidate.value) === selectedKey)?.value)
				.filter((item): item is Primitive => item !== undefined);

			onChange(selectedValues);

			return;
		}

		const selectedValues = selectedKeys
			.map((selectedKey) => {
				const option = options.find((candidate) => getOptionKey(candidate.value) === selectedKey);

				if (!option) {
					return null;
				}

				const sanitizedOption = { ...option };

				if (sanitizedOption.icon && isValidElement(sanitizedOption.icon)) {
					delete sanitizedOption.icon;
				}

				return sanitizedOption;
			})
			.filter((item): item is SelectOption => Boolean(item));

		onChange(selectedValues);
	};

	if (hidden) {
		return null;
	}

	return (
		<ReactAriaSelect<SelectOption, 'multiple'>
			selectionMode='multiple'
			isDisabled={disabled}
			value={currentValueKeys}
			onOpenChange={(isOpen) => {
				if (!isOpen) {
					setSearchTerm('');
				}
			}}
			onChange={handleSelectionChange}
			placeholder={placeholder}
			{...rest}
			className='es:group es:w-fill'
		>
			<BaseControl
				label={label}
				icon={icon}
				subtitle={subtitle}
				action={action}
				actions={actions}
				help={help}
				inline={inline}
				labelAs={Label}
			>
				<div
					className={clsx(selectControlClass({ disabled, flat, clearable: true, hasMinWidth: !noMinWidth, inline }), className)}
					ref={ref}
				>
					<Button className={selectButtonClass({ size })}>
						<SelectValue<SelectOption> className='es:pointer-events-none es:select-none'>
							{() => {
								if (!currentValue.length) {
									return (
										<span className='es:pointer-events-none es:pr-24 es:text-sm es:text-gray-900 es:select-none es:group-disabled:text-gray-1000 es:forced-colors:group-disabled:text-[GrayText]'>
											{placeholder}
										</span>
									);
								}

								if (currentValue.length === 1 && customValueDisplay) {
									return customValueDisplay(currentValue[0] ?? null);
								}

								return <MultiSelectSummary items={currentValue} />;
							}}
						</SelectValue>

						<div
							className={clsx(
								'es:absolute es:inset-y-0 es:right-12 es:my-auto es:flex es:items-center',
								disabled ? 'es:text-gray-600 es:forced-colors:text-[GrayText]' : 'es:text-gray-900',
							)}
							aria-hidden='true'
						>
							{!customDropdownArrow
								? cloneElement(dropdownCaret, {
										className: 'es:w-16 es:stroke-[1.6]',
									})
								: null}

							{customDropdownArrow ? <div aria-hidden='true'>{customDropdownArrow}</div> : null}
						</div>
					</Button>

					{clearable && !disabled && <SelectClearButton multi />}

					<SelectedItemsPopover
						items={currentValue}
						getIcon={(item) => getOptionIcon(item.icon)}
						onReorder={(items) => {
							if (simpleValue) {
								onChange(items.map((item) => item.value));
								return;
							}

							onChange(
								items.map((item) => {
									const option = { ...item };
									if (isValidElement(option.icon)) {
										delete option.icon;
									}
									return option;
								}),
							);
						}}
						hidden={Boolean(noReorder) || disabled}
						style={getPopoverStyle(null)}
					/>
				</div>

				<Popover
					className={({ isEntering, isExiting }) =>
						clsx(
							selectPopoverClass,
							searchable ? 'es:grid-rows-[auto_minmax(0,1fr)]' : 'es:grid-rows-1',
							'es:motion-ease-spring-bouncy es:motion-duration-300',
							'es:placement-top:origin-bottom-left es:placement-bottom:origin-top-left',
							isEntering && 'es:motion-opacity-in-0 es:motion-scale-x-in-95 es:motion-scale-y-in-85',
							isEntering && 'es:placement-top:motion-translate-y-in-[0.5rem] es:placement-bottom:motion-translate-y-in-[-0.5rem]',
							isExiting && 'es:motion-opacity-out-0 es:motion-scale-x-out-95 es:motion-scale-y-out-85',
							isExiting && 'es:placement-top:motion-translate-y-out-[0.5rem] es:placement-bottom:motion-translate-y-out-[-0.5rem]',
						)
					}
					placement='bottom left'
					maxHeight={260}
					triggerRef={ref}
					style={getPopoverStyle(null)}
				>
					{searchable ? (
						<Autocomplete
							filter={() => true}
							inputValue={searchTerm}
							onInputChange={setSearchTerm}
						>
							<SearchField
								aria-label={__('Search', 'eightshift-ui-components')}
								className='es:relative es:flex es:items-center'
								autoFocus
							>
								<Input
									placeholder={__('Search...', 'eightshift-ui-components')}
									className={selectSearchClass}
								/>

								<SearchFieldClearButton />
							</SearchField>

							<ListBox
								className={searchableSelectListClass}
								renderEmptyState={() => (
									<RichLabel
										icon={searchEmpty}
										label={__('No results', 'eightshift-ui-components')}
										subtitle={__('Try a different search term', 'eightshift-ui-components')}
										className='es:mx-auto es:min-h-56 es:w-fit es:shrink-0 es:motion-preset-slide-up es:p-8 es:motion-ease-spring-bouncy es:motion-duration-200'
										iconClassName='es:text-color-1100 es:icon:size-28!'
										noColor
									/>
								)}
							>
								{groupedOptions ? (
									<Collection items={groupedOptions}>
										{(item) => (
											<ListBoxSection
												id={item.key}
												className='es:flex es:shrink-0 es:flex-col es:gap-px'
											>
												<Header className='es:px-10 es:pt-12 es:pb-4 es:select-none'>
													<RichLabel
														icon={item.icon}
														label={item.label}
														subtitle={item.subtitle}
														endIcon={item.endIcon}
														fullWidth
													/>
												</Header>
												<Collection items={item.options}>{(subItem) => renderItem(subItem)}</Collection>
											</ListBoxSection>
										)}
									</Collection>
								) : (
									<Collection items={filteredOptions}>{(item) => renderItem(item)}</Collection>
								)}
							</ListBox>
						</Autocomplete>
					) : (
						<ListBox
							className={selectListClass}
							renderEmptyState={() => (
								<RichLabel
									icon={searchEmpty}
									label={__('No results', 'eightshift-ui-components')}
									subtitle={__('Try a different search term', 'eightshift-ui-components')}
									className='es:mx-auto es:min-h-56 es:w-fit es:motion-preset-slide-up es:p-8 es:motion-ease-spring-bouncy es:motion-duration-200'
									iconClassName='es:text-color-1100 es:icon:size-28!'
									noColor
								/>
							)}
						>
							{groupedOptions ? (
								<Collection items={groupedOptions}>
									{(item) => (
										<ListBoxSection
											id={item.key}
											className='es:flex es:shrink-0 es:flex-col es:gap-px'
										>
											<Header className='es:px-10 es:pt-12 es:pb-4 es:select-none'>
												<RichLabel
													icon={item.icon}
													label={item.label}
													subtitle={item.subtitle}
													endIcon={item.endIcon}
													fullWidth
												/>
											</Header>
											<Collection items={item.options}>{(subItem) => renderItem(subItem)}</Collection>
										</ListBoxSection>
									)}
								</Collection>
							) : (
								<Collection items={options}>{(item) => renderItem(item)}</Collection>
							)}
						</ListBox>
					)}
				</Popover>
			</BaseControl>
		</ReactAriaSelect>
	);
};
