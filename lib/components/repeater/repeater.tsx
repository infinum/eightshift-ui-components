import { __, sprintf } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { getListLabel, ReorderableGrid, type ListItemControls } from '../list/reorderable-grid';
import { useReorderableRows } from '../list/use-reorderable-rows';
import type { Key } from 'react-aria-components';
import { Checkbox } from '../checkbox/checkbox';
import { isString } from '../../utilities/es-dash';
import type { Prettify } from '../../utilities/types';

import { add, checkCircle, checkSquare, moreH, panelCollapse, panelExpand } from '../../icons/internal';
import { AnimatedVisibility } from '../animated-visibility/animated-visibility';
import { BaseControl } from '../base-control/base-control';
import { Button } from '../button/button';
import { Menu, MenuItem, MenuSeparator } from '../menu/menu';
import { RepeaterContext, type RepeaterOpenItems } from './repeater-context';

type RepeaterItemData = object;
type RepeaterListItemValue<Item extends object> = Item & { disabled?: boolean };
type RepeaterChildValue<Item extends object> = RepeaterListItemValue<Item> & {
	updateData: (newValue: Partial<Item>) => void;
	itemIndex: number;
	deleteItem: () => void;
};
type AddButtonProps<Item extends object> = {
	addItem: (additional?: Partial<RepeaterListItemValue<Item>>) => void;
	disabled?: boolean;
};

type RepeaterProps<Item extends object = object> = {
	children: (item: RepeaterChildValue<Item>, controls: ListItemControls) => ReactNode;
	/** Function to run when the items change. */
	onChange: (items: Item[]) => void;
	/** Data to display in the repeater. */
	items: Item[];
	/** Icon to display in the label. */
	icon?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Subtitle to display. */
	subtitle?: ReactNode;
	/** Help text to display below the input. */
	help?: ReactNode;
	/** Actions to display to the right of the label. */
	actions?: ReactNode;
	/** If `true`, the empty state will not be displayed when there are no items. */
	hideEmptyState?: boolean;
	/** Additional properties to add to a new item. Defaults to `{}`. */
	addDefaultItem?: Partial<RepeaterListItemValue<Item>>;
	/** If `true`, the add button is disabled. */
	addDisabled?: boolean;
	/** Function to run after an item is added. */
	onAfterItemAdd?: (item: Item) => void;
	/** Function to run after an item is removed. */
	onAfterItemRemove?: (item: RepeaterListItemValue<Item>) => void;
	/** The minimum number of items that must be present. If there are less items than this, deleting items will be disabled. */
	minItems?: number;
	/** The maximum number of items that can be present. If there are more items than this, adding items will be disabled. */
	maxItems?: number;
	/** If provided, overrides the default add button. */
	addButton?: (props: AddButtonProps<Item>) => ReactNode;
	/** Classes to pass to the item wrapper. */
	className?: string;
	/** Allows overriding the default empty state. */
	emptyState?: ReactNode;
	/** If `true`, the "Expand all"/"Collapse all" button is not displayed. */
	noExpandAllButton?: boolean;
	/** If `true`, the "Duplicate" button is not displayed. */
	noDuplicateButton?: boolean;
	/** Show a Select items action for batch removal. */
	allowBatchSelection?: boolean;
	/** @deprecated Dragging no longer removes items. Use the item menu to remove them. */
	noDragToRemove?: boolean;
	/** Options to add in the "More options" menu. */
	moreOptions?: ReactNode;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	itemLabelProp?: string;
};

/**
 * A component that allows re-ordering a list of items with additional sub-options.
 *
 * @component
 * @param {RepeaterProps} props - Component props.
 *
 * @returns {JSX.Element} The Repeater component.
 *
 * @example
 * <Repeater
 * 	label='My repeater'
 * 	items={items}
 * 	onChange={setItems}
 * >
 * 	{(item) => {
 * 		const { title, updateData } = item;
 *
 * 		return (
 * 			<RepeaterItem
 * 				label={title ?? 'New item'}
 * 				icon={myIcon}
 * 			>
 * 				<InputField
 * 					label='Title'
 * 					type='text'
 * 					value={title}
 * 					onChange={(value) => updateData({ title: value })}
 * 				/>
 * 			</RepeaterItem>
 * 		);
 * 	}}
 * </Repeater>
 */
const mergeItem = <Item extends object>(item: Item, newValue: Partial<Item>): Item => ({ ...item, ...newValue });

export const Repeater = <Item extends RepeaterItemData>(props: Prettify<RepeaterProps<Item>>) => {
	const {
		children,
		onChange,
		items,
		icon,
		label,
		subtitle,
		help,
		actions,
		hideEmptyState,
		addDefaultItem = {},
		addDisabled,
		onAfterItemAdd,
		onAfterItemRemove,
		minItems,
		maxItems,
		addButton,
		className,
		emptyState,
		noExpandAllButton,
		noDuplicateButton,
		allowBatchSelection,
		moreOptions,
		itemLabelProp,
		hidden,
	} = props;

	const [selecting, setSelecting] = useState(false);
	const [selectedKeys, setSelectedKeys] = useState<Set<Key>>(() => new Set());
	const moreOptionsButton = useRef<HTMLButtonElement>(null);
	const [duplicatedItem, setDuplicatedItem] = useState<Item>();
	const [allOpen, setAllOpen] = useState(false);
	const [openItems, setOpenItems] = useState<RepeaterOpenItems>({});

	if (!Array.isArray(items)) {
		console.warn(__("Repeater: 'items' are not an array or are undefined!", 'eightshift-ui-components'));
	}

	const canDelete = items.length > (minItems ?? 0);
	const canAdd = items.length < (maxItems ?? Number.MAX_SAFE_INTEGER) && !addDisabled;

	const addItem = useCallback(
		(additional: Partial<RepeaterListItemValue<Item>> = {}) => {
			if (!canAdd) {
				return undefined;
			}

			// SAFETY: Repeater's documented add defaults and additions together define a complete Item supplied by the consumer.
			const newItem = mergeItem(addDefaultItem, additional) as Item;

			onChange([...items, newItem]);
			onAfterItemAdd?.(newItem);
			return newItem;
		},
		[addDefaultItem, canAdd, items, onAfterItemAdd, onChange],
	);

	const rows = useReorderableRows(items);
	const selectionActive = Boolean(allowBatchSelection && selecting);
	const selectedRows = rows.filter(({ id }) => selectedKeys.has(id));
	const activeKeys = new Set<Key>(selectedRows.map(({ id }) => id));
	const allSelected = rows.length > 0 && selectedRows.length === rows.length;
	const canRemoveSelected = selectedRows.length > 0 && rows.length - selectedRows.length >= (minItems ?? 0);
	const toggleSelectionMode = () => {
		setSelecting(!selecting);
		setSelectedKeys(new Set());
	};
	const removeSelected = () => {
		if (!canRemoveSelected) {
			return;
		}
		moreOptionsButton.current?.focus();
		onChange(rows.filter(({ id }) => !activeKeys.has(id)).map(({ item }) => item));
		setSelectedKeys(new Set());
		selectedRows.forEach(({ item }) => onAfterItemRemove?.(item));
	};
	const removeItem = (id: string) => {
		const row = rows.find((candidate) => candidate.id === id);
		if (!row || !canDelete) {
			return;
		}
		onChange(rows.filter((candidate) => candidate.id !== id).map(({ item }) => item));
		onAfterItemRemove?.(row.item);
	};

	if (hidden) {
		return null;
	}

	return (
		<BaseControl
			icon={icon}
			label={label}
			subtitle={subtitle}
			help={help}
			actions={
				<>
					{actions}

					<Menu
						tooltip={__('More options', 'eightshift-ui-components')}
						triggerIcon={moreH}
						triggerProps={{ type: 'ghost', forwardedRef: moreOptionsButton, 'aria-label': __('More options', 'eightshift-ui-components') }}
						hidden={!selectionActive && (items.length < 1 || (noExpandAllButton && !moreOptions && !allowBatchSelection))}
					>
						{!noExpandAllButton ? (
							<MenuItem
								icon={allOpen ? panelCollapse : panelExpand}
								onClick={() => {
									setOpenItems({});
									setAllOpen(!allOpen);
								}}
							>
								{allOpen ? __('Collapse all', 'eightshift-ui-components') : __('Expand all', 'eightshift-ui-components')}
							</MenuItem>
						) : null}

						{allowBatchSelection && (
							<MenuItem
								icon={selectionActive ? checkCircle : checkSquare}
								onClick={toggleSelectionMode}
							>
								{selectionActive ? __('Done selecting', 'eightshift-ui-components') : __('Select items', 'eightshift-ui-components')}
							</MenuItem>
						)}
						{moreOptions && (!noExpandAllButton || allowBatchSelection) && <MenuSeparator />}
						{moreOptions}
					</Menu>

					{!addButton ? (
						<Button
							type='primary'
							onPress={() => addItem()}
							icon={add}
							className={!hideEmptyState && items.length < 1 ? 'es:invisible' : undefined}
							tooltip={__('Add item', 'eightshift-ui-components')}
							disabled={!canAdd}
						/>
					) : null}

					{addButton ? <div className={clsx(!hideEmptyState && items.length < 1 && 'es:invisible')}>{addButton({ addItem, disabled: !canAdd })}</div> : null}
				</>
			}
			className='es:w-full'
		>
			{selectionActive && (
				<div className='es:flex es:flex-wrap es:items-center es:gap-8'>
					<div className='es:shrink-0'>
						<Checkbox
							label={__('Select all', 'eightshift-ui-components')}
							alignEnd
							checked={allSelected}
							indeterminate={!allSelected && selectedRows.length > 0}
							disabled={!rows.length}
							onChange={(checked) => setSelectedKeys(new Set(checked ? rows.map(({ id }) => id) : []))}
						/>
					</div>
					<span
						role='status'
						className='es:text-sm es:text-gray-1000'
					>
						{sprintf(__('%d selected', 'eightshift-ui-components'), selectedRows.length)}
					</span>
					<Button
						type='primary'
						className='es-uic-theme-red'
						disabled={!canRemoveSelected}
						onPress={removeSelected}
					>
						{__('Remove selected', 'eightshift-ui-components')}
					</Button>
				</div>
			)}
			<ReorderableGrid
				rows={rows}
				label={getListLabel(label)}
				className={clsx('es:flex es:flex-col', className)}
				onReorder={onChange}
				itemControlsPlacement='custom'
				moveMenuInItem
				dividers
				enteringItem={duplicatedItem}
				selection={selectionActive ? { keys: activeKeys, onChange: (next) => setSelectedKeys(new Set(next === 'all' ? rows.map(({ id }) => id) : next)) } : undefined}
				getRowLabel={(item) => {
					const text: unknown = itemLabelProp && Object.entries(item).find(([key]) => key === itemLabelProp)?.[1];
					return isString(text) ? text : undefined;
				}}
				isDragDisabled={(id) => openItems[id] ?? allOpen}
			>
				{({ id, item }, index, isDragged, controls) => {
					const deleteItem = () => removeItem(id);
					const isItemOpen = openItems[id] ?? allOpen;
					return (
						<RepeaterContext.Provider
							value={{
								controls,
								deleteItem,
								duplicateItem: () => setDuplicatedItem(addItem(item)),
								isDragged,
								canDelete,
								canAdd,
								allOpen,
								setOpenItems,
								isItemOpen,
								id,
								noDuplicateButton,
							}}
						>
							{children(
								{
									...item,
									disabled: isItemOpen,
									updateData: (next) => onChange(items.map((current, i) => (i === index ? mergeItem(current, next) : current))),
									itemIndex: index,
									deleteItem,
								},
								controls,
							)}
						</RepeaterContext.Provider>
					);
				}}
			</ReorderableGrid>

			<AnimatedVisibility visible={items.length < 1}>
				{emptyState}

				{!hideEmptyState ? (
					<div className='es:flex es:flex-col es:items-center es:gap-8 es:rounded-6 es:border es:border-dashed es:border-gray-400 es:p-16 es:text-center es:text-sm es:text-gray-500'>
						{!addButton ? (
							<Button
								type='primary'
								onPress={() => addItem()}
								icon={add}
								className='es:icon:size-16'
								disabled={!canAdd}
							>
								{__('Add item', 'eightshift-ui-components')}
							</Button>
						) : null}

						{addButton && !hideEmptyState ? addButton({ addItem, disabled: !canAdd }) : null}
					</div>
				) : null}
			</AnimatedVisibility>
		</BaseControl>
	);
};
