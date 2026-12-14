import { __, sprintf } from '@wordpress/i18n';
import clsx from 'clsx';
import { highlightFocusedOption, moveMenuHighlight } from '../menu-highlight';
import { useContext, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Button, ListBoxItem, SelectStateContext } from 'react-aria-components';

import { Icon, reorder } from '../../icons/internal';
import { clear } from '../../icons/ui-icons';
import { Tooltip } from '../tooltip/tooltip';
import { OptionCheckmark } from '../option-checkmark';
import { inputActionButtonClass } from '../input-field/input-clear-button';
import type { Prettify } from '../../utilities/types';

export type Primitive = string | number | boolean;

export const MultiSelectSummary = ({ items }: { items: ReadonlyArray<{ label: string }> }) => {
	let label = items.map((item) => item.label).join(', ');
	if (items.length > 3) {
		label = sprintf(__('%s items', 'eightshift-ui-components'), String(items.length));
	}

	return <span className='es:block es:truncate es:pe-24 es:text-sm'>{label}</span>;
};

type SelectPropertyValue = string | number | boolean | bigint | symbol | null | undefined | object;

export const isPrimitive = <T,>(value: T): value is T & Primitive => {
	const valueTag = Object.prototype.toString.call(value);

	return valueTag === '[object String]' || valueTag === '[object Number]' || valueTag === '[object Boolean]';
};

export const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

export const getOptionKey = (value: Primitive) => JSON.stringify([value]);

type IconValue = string | JSX.Element | null;

type SelectOption<Value extends Primitive = string> = {
	label: string;
	value: Value;
};

export const isSelectOption = <T,>(value: T): value is T & SelectOption<Primitive> => value instanceof Object && 'value' in value && isPrimitive(value.value);

type GroupValue = {
	label?: ReactNode;
	icon?: IconValue;
	subtitle?: ReactNode;
	endIcon?: IconValue;
};

type GroupValueMapping = object;

const getPropertyValue = <T extends object>(value: T, key: string): SelectPropertyValue => {
	// SAFETY: SelectPropertyValue covers every JavaScript property value exposed by option extensions.
	const entries = Object.entries(value) as Array<[string, SelectPropertyValue]>;

	return entries.find(([entryKey]) => entryKey === key)?.[1];
};

const getGroupValue = <Mapping extends object>(mapping: Mapping | undefined, key: string): GroupValue | undefined => {
	if (!mapping) {
		return undefined;
	}

	// SAFETY: Group mappings are documented as string keys containing GroupValue objects.
	const entries = Object.entries(mapping) as Array<[string, GroupValue]>;

	return entries.find(([entryKey]) => entryKey === key)?.[1];
};

type GroupedOption<Option extends SelectOption<Primitive> = SelectOption> = {
	key: string;
	label: ReactNode;
	icon: ReactNode;
	subtitle: ReactNode;
	endIcon: ReactNode;
	options: Option[];
};

type OptionItemBaseProps = Omit<ComponentPropsWithoutRef<typeof ListBoxItem>, 'className'> & {
	className?: string;
	children?: ReactNode;
	extraPre?: ReactNode;
	extraAfter?: ReactNode;
	selectIndicator?: boolean;
	value?: Pick<SelectOption<Primitive>, 'label'> & { subtitle?: ReactNode };
};

type SelectClearButtonProps = {
	multi?: boolean;
};

type SelectStateValue = {
	value: unknown[] | object | string | null;
	setValue: (value: null) => void;
	close: () => void;
};

export const OptionItemBase = (props: Prettify<OptionItemBaseProps>) => (
	<ListBoxItem
		{...props}
		textValue={props.value?.label}
		onHoverStart={(event) => {
			moveMenuHighlight(event.target);
			props.onHoverStart?.(event);
		}}
		className={(state) =>
			clsx(
				'es:flex es:shrink-0 es:items-center-safe es:gap-6 es:rounded-[calc(var(--es-radius-12)-4px)] es:text-gray-1100 es:select-none es:any-focus:outline-hidden',
				'es:icon:size-16! es:icon:shrink-0',
				props.value?.subtitle && 'es:px-8 es:py-4',
				!props.value?.subtitle && 'es:p-8',
				!state.isDisabled && 'es:hover:text-on-accent es:focus-visible:text-on-accent es:focus-visible:inset-ring es:focus-visible:inset-ring-on-accent/35',
				state.isDisabled && 'es:text-gray-500',
				props.className,
			)
		}
	>
		{({ isSelected, isFocusVisible }) => (
			<>
				{isFocusVisible && (
					<span
						hidden
						ref={highlightFocusedOption}
					/>
				)}
				{props.extraPre}

				{props.children}

				{props.selectIndicator && <OptionCheckmark selected={isSelected} />}

				{props.extraAfter}
			</>
		)}
	</ListBoxItem>
);

/**
 * Utils for `simpleValue`-capable components.
 */

/**
 * Handles getting the current value.
 *
 * @param {boolean} simpleValue - Whether `simpleValue` is set.
 * @param {SelectOption[] | SelectOption | Primitive[] | Primitive} value - Current value.
 * @param {SelectOption[]} [options] - Options passed to the component.
 *
 * @returns {SelectOption[] | SelectOption | Primitive[] | Primitive | undefined} Appropriate output for the given input combination.
 */
export const getValue = (simpleValue: boolean, value: SelectOption<Primitive>[] | SelectOption<Primitive> | Primitive[] | Primitive, options?: SelectOption<Primitive>[]) => {
	if (Array.isArray(value)) {
		if (simpleValue) {
			return value.map((singleValue) => options?.find(({ value: itemValue }) => itemValue === singleValue));
		}

		return value;
	}

	if (simpleValue) {
		return options?.find(({ value: itemValue }) => itemValue === value);
	}

	return value;
};

/**
 * Moves an array item before or after another item in the array.
 *
 * @template Item
 * @param {Item[]} array - The array to modify.
 * @param {Item} itemToMove - The item to move.
 * @param {Item} targetItem - The target item to move relative to.
 * @param {'before' | 'after'} [position='before'] - Where to place the moved item.
 * @returns {Item[]} New array with the item moved.
 */
export const moveArrayItem = <Item,>(array: Item[], itemToMove: Item, targetItem: Item, position: 'before' | 'after' = 'before') => {
	const result = [...array];
	const sourceIndex = result.indexOf(itemToMove);
	const targetIndex = result.indexOf(targetItem);

	if (sourceIndex === -1 || targetIndex === -1) {
		return result;
	}

	result.splice(sourceIndex, 1);

	let adjustedTargetIndex = targetIndex;

	if (position === 'after') {
		adjustedTargetIndex = sourceIndex < targetIndex ? targetIndex : targetIndex + 1;
	} else if (sourceIndex < targetIndex) {
		adjustedTargetIndex = targetIndex - 1;
	}

	result.splice(adjustedTargetIndex, 0, itemToMove);

	return result;
};

export const SelectClearButton = ({ multi = false }: Prettify<SelectClearButtonProps>) => {
	// SAFETY: React Aria provides this context to descendants of its Select component.
	const state = useContext(SelectStateContext) as SelectStateValue | null;
	if (!state || state.value === null || (multi && Array.isArray(state.value) && state.value.length === 0)) {
		return null;
	}

	return (
		<div className='es:mt-4 es:border-t es:border-gray-400/40 es:p-4'>
			<Button
				data-clear-all={multi || undefined}
				onHoverStart={multi ? (event) => moveMenuHighlight(event.target) : undefined}
				onFocus={multi ? (event) => moveMenuHighlight(event.currentTarget) : undefined}
				className={clsx(
					'es:flex es:min-h-32 es:w-full es:items-center es:gap-8 es:rounded-8 es:px-8 es:text-start es:text-sm es:text-gray-1200',
					multi ? 'es:hover:text-on-accent es:focus-visible:text-on-accent' : 'es:hover:bg-gray-200 es:focus-visible:bg-gray-200',
				)}
				onPress={() => {
					state.setValue(null);
					state.close();
				}}
				slot={null}
			>
				<span
					aria-hidden='true'
					className='es:grid es:size-16 es:shrink-0 es:place-items-center es:icon:size-16'
				>
					{clear}
				</span>
				{multi ? __('Clear all', 'eightshift-ui-components') : __('Clear value', 'eightshift-ui-components')}
			</Button>
		</div>
	);
};

export const SelectReorderButton = () => {
	const label = __('Reorder', 'eightshift-ui-components');

	return (
		<Tooltip text={label}>
			<Button
				slot={null}
				aria-label={label}
				className={inputActionButtonClass}
			>
				{reorder}
			</Button>
		</Tooltip>
	);
};

/**
 * Groups options by a key.
 *
 * @param {SelectOption[]} [filteredOptions] - Options to group.
 * @param {string} [groupKey] - Key to group by.
 * @param {GroupValueMapping} [groupValueMapping] - Mapping of group keys to labels and icons.
 *
 * @returns {GroupedOption[] | null} Grouped options.
 */
export const getGroupedOptions = <Option extends SelectOption<Primitive>, Mapping extends object = GroupValueMapping>(
	filteredOptions?: Option[] | null,
	groupKey?: string,
	groupValueMapping?: Mapping,
): GroupedOption<Option>[] | null => {
	if (!groupKey || !filteredOptions || filteredOptions.length === 0) {
		return null;
	}

	const groups = new Map<string, Option[]>();

	for (const item of filteredOptions) {
		const groupValue = getPropertyValue(item, groupKey);
		const key = isStringValue(groupValue) ? groupValue : '_other';
		const options = groups.get(key) ?? [];

		options.push(item);
		groups.set(key, options);
	}

	return [...groups].map(([key, options]) => {
		const mapping = getGroupValue(groupValueMapping, key);

		return {
			key,
			label: mapping?.label ?? (key === '_other' ? __('Other', 'eightshift-ui-components') : key),
			icon: mapping?.icon ? <Icon icon={mapping.icon} /> : null,
			subtitle: mapping?.subtitle ?? null,
			endIcon: mapping?.endIcon ? <Icon icon={mapping.endIcon} /> : null,
			options,
		};
	});
};
