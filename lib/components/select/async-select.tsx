import { __ } from '@wordpress/i18n';
import clsx from 'clsx';
import type { Key, Selection } from '@react-types/shared';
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
	type SelectProps as ReactAriaSelectProps,
	type SelectValueRenderProps,
} from 'react-aria-components';
import { cloneElement, useMemo, useRef, type CSSProperties, type JSX, type ReactNode } from 'react';
import { useAsyncList } from 'react-stately';
import { loadAsyncSelectOptions } from './async-select-loader';

import { Icon, Spinner, dropdownCaret, searchEmpty } from '../../icons/internal';
import { unescapeHTML } from '../../utilities';
import { BaseControl } from '../base-control/base-control';
import { SearchFieldClearButton } from '../input-field/input-clear-button';
import { RichLabel } from '../rich-label/rich-label';
import { getGroupedOptions, getOptionKey, isPrimitive, isStringValue, OptionItemBase, SelectClearButton, type Primitive } from './shared';
import { searchableSelectListClass, selectButtonClass, selectControlClass, selectPopoverClass, selectSearchClass } from './styles';
import type { Prettify } from '../../utilities/types';

type IconValue = string | JSX.Element | null;
type SelectSize = 'small' | 'medium' | 'default' | 'large';

interface RawAsyncItem {
	toString(): string;
}

type AsyncFetchedData = RawAsyncItem[] | { jokes?: RawAsyncItem[] };
type RawItemValue = string | number | boolean | bigint | symbol | null | undefined | object;

type AsyncSelectOption = {
	label: string;
	value: Primitive;
	metadata?: RawAsyncItem | null;
	meta?: RawAsyncItem | null;
	subtitle?: string;
	icon?: IconValue;
	className?: string;
};

type GroupValueMapping = object;

const getRawItemValue = (item: RawAsyncItem, key: string): RawItemValue => {
	// SAFETY: RawItemValue covers every JavaScript property value exposed by fetched items.
	const entries = Object.entries(item) as Array<[string, RawItemValue]>;

	return entries.find(([entryKey]) => entryKey === key)?.[1];
};

const setRawItemValue = <Value,>(item: RawAsyncItem, key: string, value: Value): void => {
	Object.defineProperty(item, key, { configurable: true, enumerable: true, value, writable: true });
};

const isNumberValue = <T,>(value: T): value is T & number => Object.prototype.toString.call(value) === '[object Number]';

type AsyncSelectProps = Omit<
	ReactAriaSelectProps<AsyncSelectOption>,
	'children' | 'className' | 'isDisabled' | 'selectedKey' | 'defaultSelectedKey' | 'onSelectionChange' | 'items' | 'placeholder' | 'value' | 'onChange'
> & {
	/** Label of the component. */
	label?: ReactNode;
	/** Help text of the component. */
	help?: ReactNode;
	/** Icon of the component. */
	icon?: IconValue;
	/** Subtitle of the component. */
	subtitle?: ReactNode;
	/** Actions to show to the right of the label. */
	actions?: ReactNode;
	/** Action to show beside the label, including when inline. Takes precedence over `actions`. */
	action?: ReactNode;
	/** Whether the Select menu is displayed inline with the label, to the right. */
	inline?: boolean;
	/** Current value of the select. */
	value: AsyncSelectOption | null;
	/** Function to call when the value changes. */
	onChange: (value: AsyncSelectOption | null) => void;
	/** Whether the select is clearable. Defaults to `false`. */
	clearable?: boolean;
	/** Whether the select is disabled. Defaults to `false`. */
	disabled?: boolean;
	/** Placeholder text to show when no value is selected. Defaults to `Select...`. */
	placeholder?: string;
	/** Function to get the label for the item from the fetched data. `(item) => string`. Defaults to reading `item.label`. */
	getLabel?: (item: RawAsyncItem) => string | undefined;
	/** Function to get the value for the item from the fetched data. `(item) => string | number | boolean`. Defaults to reading `item.value`. */
	getValue?: (item: RawAsyncItem) => Primitive | undefined;
	/** Function to get the metadata for the item from the fetched data. `(item) => object` (optional). */
	getMeta?: (item: RawAsyncItem) => RawAsyncItem | null | undefined;
	/** Function to get the icon for the item from the fetched data. `(item) => JSX.Element | string`. */
	getIcon?: (item: RawAsyncItem | AsyncSelectOption) => IconValue;
	/** Function to get the subtitle for the item from the fetched data. `(item) => string`. */
	getSubtitle?: (item: RawAsyncItem) => string | undefined;
	/** Function to get the group name for the item from the fetched data. `(item) => string`. */
	getGroup?: (item: RawAsyncItem) => string | undefined;
	/** Function to pre-process the fetched data before it is used in the select. `(data) => data[]`. Defaults to a passthrough. */
	getData?: (data: AsyncFetchedData) => RawAsyncItem[];
	/** Function to get the URL for fetching data. Provides typed search text if entered. `(searchText) => string`. */
	fetchUrl?: (searchText?: string) => string;
	/** Configuration object for the fetch request, passed to the `fetch` function. Defaults to `{}`. */
	fetchConfig?: RequestInit;
	/** Allows overriding the default fetch function. `(searchText, signal) => Promise`. */
	fetchFunction?: (searchText: string | undefined, signal: AbortSignal) => Promise<AsyncFetchedData>;
	/** Allows processing the options fetched from the source. `(options) => options[]`. Defaults to a passthrough. */
	processLoadedOptions?: (options: RawAsyncItem[]) => RawAsyncItem[];
	/** If provided, replaces the default item in the dropdown menu. `({ value, label, subtitle, metadata }) => JSX.Element`. */
	customMenuOption?: (item: AsyncSelectOption) => ReactNode;
	/** If provided, replaces the default current value display of each selected item. `({ value, label, subtitle, metadata }) => JSX.Element`. */
	customValueDisplay?: (item: AsyncSelectOption | null) => ReactNode;
	/** If provided, replaces the default dropdown arrow indicator. */
	customDropdownArrow?: ReactNode;
	/** Classes to pass to the select menu. */
	className?: string;
	/** If provided, the options will be grouped by this key. */
	groupKey?: string;
	/** If provided, the group headers will be mapped to these labels/icons. */
	groupValueMapping?: GroupValueMapping;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** Sets the size of the input field. Defaults to `default`. */
	size?: SelectSize;
	/** If `true`, the select menu will not have a minimum width. Defaults to `false`. */
	noMinWidth?: boolean;
	/** List of props to include to the option items. */
	extraItemProps?: string[];
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const getPopoverStyle = (triggerElement: HTMLDivElement | null) =>
	// SAFETY: React CSSProperties supports custom properties consumed by the select stylesheet.
	({
		'--select-width': triggerElement ? `${triggerElement.offsetWidth}px` : 'var(--trigger-width)',
	}) as CSSProperties;

const renderOptionIcon = (icon?: IconValue) => (icon ? <Icon icon={icon} /> : null);

const getKeyFromSelection = (selected: Selection | null | undefined) => {
	if (!selected || selected === 'all') {
		return null;
	}

	for (const key of selected) {
		if (isStringValue(key)) {
			return key;
		}

		if (isNumberValue(key)) {
			return String(key);
		}
	}

	return null;
};

const getKeyFromValue = (selected: Key | null | undefined) => {
	if (selected === null || selected === undefined) {
		return null;
	}

	if (isStringValue(selected)) {
		return selected;
	}

	if (isNumberValue(selected)) {
		return String(selected);
	}

	return null;
};

/**
 * Select menu with async loading.
 *
 * @component
 * @param {AsyncSelectProps} props - Component props.
 *
 * @returns {JSX.Element} The AsyncSelect component.
 *
 * @example
 * const [value, setValue] = useState(null);
 *
 * <AsyncSelect
 * 	label='Select items'
 * 	fetchUrl={(searchText) => `https://api.example.com/items?q=${searchText}`}
 * 	value={value}
 * 	onChange={setValue}
 * 	getLabel={(item) => item?.name}
 * 	getValue={(item) => item?.id}
 * />
 */
export const AsyncSelect = (props: Prettify<AsyncSelectProps>) => {
	const {
		label,
		help,
		icon,
		subtitle,
		action,
		actions,
		inline,
		value: rawValue,
		onChange,
		disabled = false,
		clearable = false,
		className,
		placeholder = __('Select...', 'eightshift-ui-components'),
		customMenuOption,
		customValueDisplay,
		customDropdownArrow,
		processLoadedOptions = (options) => options,
		fetchUrl,
		fetchConfig,
		fetchFunction,
		getLabel = (item) => {
			const itemLabel = getRawItemValue(item, 'label');

			return isStringValue(itemLabel) ? itemLabel : undefined;
		},
		getValue = (item) => {
			const itemValue = getRawItemValue(item, 'value');

			return isPrimitive(itemValue) ? itemValue : undefined;
		},
		getMeta,
		getIcon,
		getSubtitle,
		getGroup,
		getData = (data) => (Array.isArray(data) ? data : (data.jokes ?? [])),
		extraItemProps,
		hidden,
		groupKey,
		groupValueMapping,
		flat,
		size = 'default',
		noMinWidth = false,
		onOpenChange,
		...rest
	} = props;

	const value = rawValue;
	const ref = useRef<HTMLDivElement>(null);

	const list = useAsyncList<AsyncSelectOption>({
		initialSelectedKeys: value ? [getOptionKey(value.value)] : [],
		getKey: (item) => getOptionKey(item.value),
		async load({ signal, filterText }) {
			const loadedData = (await loadAsyncSelectOptions({ fetchFunction, fetchUrl, fetchConfig }, filterText, signal)) ?? [];

			const processedItems = processLoadedOptions(getData(loadedData));
			const output = processedItems.map((item, index) => {
				const id = getValue(item) ?? String(index);
				const optionLabel = unescapeHTML(getLabel(item) ?? '') ?? '';
				const entry: AsyncSelectOption = {
					...item,
					label: optionLabel,
					value: id,
				};

				if (getMeta) {
					const metadata = getMeta(item) ?? null;

					entry.metadata = metadata;
					entry.meta = metadata;
				}

				if (getSubtitle) {
					const optionSubtitle = unescapeHTML(getSubtitle(item) ?? '') ?? '';

					entry.subtitle = optionSubtitle || undefined;
				}

				if (getIcon) {
					entry.icon = getIcon(item);
				}

				if (getGroup) {
					setRawItemValue(entry, groupKey ?? '_group', getGroup(item));
				}

				if (extraItemProps?.length) {
					extraItemProps.forEach((propName) => {
						setRawItemValue(entry, propName, getRawItemValue(item, propName));
					});
				}

				return entry;
			});

			if ((filterText ?? '').length > 0) {
				return { items: output };
			}

			const needsSelectedValue = value && !output.find((item) => item.value === value.value);
			const extraItems = needsSelectedValue && value ? [value] : [];

			if (extraItems.length > 0) {
				output.pop();
			}

			return {
				items: [...extraItems, ...output],
			};
		},
	});

	const groupedItems = useMemo(
		() => getGroupedOptions(list.items, groupKey ?? (getGroup ? '_group' : undefined), groupValueMapping),
		[getGroup, groupKey, groupValueMapping, list.items],
	);

	const renderItem = (item: AsyncSelectOption) => {
		const itemIcon = getIcon ? getIcon(item) : item.icon;

		return (
			<OptionItemBase
				key={getOptionKey(item.value)}
				id={getOptionKey(item.value)}
				value={item}
				selectIndicator
			>
				{customMenuOption ? customMenuOption(item) : null}

				{!customMenuOption ? (
					<RichLabel
						icon={renderOptionIcon(itemIcon)}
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

	if (hidden) {
		return null;
	}

	const handleSelection = (selectedKey: string | null) => {
		if (!selectedKey) {
			onChange(null);

			return;
		}

		const item = list.items.find((entry) => getOptionKey(entry.value) === selectedKey);

		if (!item) {
			onChange(null);

			return;
		}

		const sanitizedItem = { ...item };

		if ('id' in sanitizedItem) {
			delete sanitizedItem.id;
		}

		onChange(sanitizedItem);
	};

	return (
		<ReactAriaSelect<AsyncSelectOption>
			isDisabled={disabled}
			value={value ? getOptionKey(value.value) : null}
			allowsEmptyCollection
			onOpenChange={(isOpen) => {
				if (isOpen && (!list.isLoading || list.filterText !== '')) {
					list.setFilterText('');
				}
				onOpenChange?.(isOpen);
			}}
			onChange={(selected) => handleSelection(getKeyFromValue(selected))}
			placeholder={placeholder}
			{...rest}
			className='es:group es:w-fill'
		>
			<BaseControl
				label={label}
				icon={renderOptionIcon(icon)}
				subtitle={subtitle}
				action={action}
				actions={actions}
				help={help}
				inline={inline}
				labelAs={Label}
			>
				<div
					className={clsx(selectControlClass({ disabled, flat, clearable, hasMinWidth: !noMinWidth, inline }), className)}
					ref={ref}
				>
					<Button className={selectButtonClass({ size })}>
						<SelectValue<AsyncSelectOption>>
							{({ isPlaceholder, selectedItems }: SelectValueRenderProps<AsyncSelectOption>) => {
								const [selectedItem] = selectedItems;

								if (!isPlaceholder && selectedItem && customValueDisplay) {
									return customValueDisplay(selectedItem);
								}

								if (!selectedItem) {
									return (
										<span className='es:pointer-events-none es:text-sm es:text-gray-900 es:select-none es:group-disabled:text-gray-1000 es:forced-colors:group-disabled:text-[GrayText]'>
											{placeholder}
										</span>
									);
								}

								const selectedIcon = getIcon ? getIcon(selectedItem) : selectedItem.icon;

								return (
									<RichLabel
										icon={renderOptionIcon(selectedIcon)}
										label={selectedItem.label}
										subtitle={selectedItem.subtitle}
										className={clsx('es:w-full es:grow', disabled && 'es:pointer-events-none es:grayscale')}
										iconClassName='es:pointer-events-none es:select-none'
										labelClassName='es:line-clamp-1'
										fullSizeSubtitle
										subtitleClassName='es:-mt-px es:text-xs es:line-clamp-1'
									/>
								);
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

					{clearable && !disabled && <SelectClearButton />}
				</div>

				<Popover
					className={({ isEntering, isExiting }) =>
						clsx(
							selectPopoverClass,
							'es:grid-rows-[auto_minmax(0,1fr)]',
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
					<Autocomplete
						inputValue={list.filterText}
						onInputChange={(text) => {
							if (text !== list.filterText) {
								list.setFilterText(text);
							}
						}}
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

						{list.isLoading ? (
							<div className='es:flex es:min-h-64 es:items-center es:justify-center es:p-12'>
								<Spinner />
							</div>
						) : null}

						<ListBox
							className={clsx(searchableSelectListClass, list.isLoading && 'es:hidden')}
							selectedKeys={list.selectedKeys}
							onSelectionChange={(selected) => {
								list.setSelectedKeys(selected);
								handleSelection(getKeyFromSelection(selected));
							}}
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
							{groupedItems ? (
								<Collection items={groupedItems}>
									{(section) => (
										<ListBoxSection
											id={section.key}
											className='es:flex es:shrink-0 es:flex-col es:gap-px'
										>
											<Header className='es:px-10 es:pt-12 es:pb-4 es:select-none'>
												<RichLabel
													icon={section.icon}
													label={section.label}
													subtitle={section.subtitle}
													endIcon={section.endIcon}
													fullWidth
												/>
											</Header>
											<Collection items={section.options}>{(item) => renderItem(item)}</Collection>
										</ListBoxSection>
									)}
								</Collection>
							) : (
								<Collection items={list.items}>{(item) => renderItem(item)}</Collection>
							)}
						</ListBox>
					</Autocomplete>
				</Popover>
			</BaseControl>
		</ReactAriaSelect>
	);
};
