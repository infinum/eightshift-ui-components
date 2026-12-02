import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { Children, cloneElement, isValidElement, type ComponentProps, type ReactNode, useMemo } from 'react';
import { DraggableListItem } from './draggable-list-item';
import { getListLabel, ReorderableGrid, type ItemControlsPlacement, type ListItemControls } from '../list/reorderable-grid';
import { useReorderableRows } from '../list/use-reorderable-rows';
import { BaseControl } from '../base-control/base-control';
import type { Prettify } from '../../utilities/types';

type DraggableListRenderContext<TItem extends object> = TItem & {
	updateData: (newValue: Partial<TItem>) => void;
	itemIndex: number;
	deleteItem: () => void;
};

type DraggableListProps<TItem extends object> = Omit<ComponentProps<typeof BaseControl>, 'children'> & {
	children: (item: DraggableListRenderContext<TItem>, controls: ListItemControls) => ReactNode;
	/** By default, controls appear before a built-in item's children, or after a custom row. Set an explicit placement to override this. */
	itemControlsPlacement?: ItemControlsPlacement | 'trailing';
	/** Additional menu items for each row, shown after the built-in move actions. */
	itemMenuOptions?: (item: DraggableListRenderContext<TItem>) => ReactNode;
	/** Data to display in the list. */
	items?: TItem[] | null;
	/** Function to run when the items change. */
	onChange: (items: TItem[]) => void;
	itemClassName?: string;
	itemContainerClassName?: string;
	/** Show a divider between rows. Defaults to `true`. */
	dividers?: boolean;
	/** Function to run after an item is removed. */
	onAfterItemRemove?: (item: TItem) => void;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

function containsDragHandle(content: ReactNode, dragHandle: ReactNode): boolean {
	let found = false;
	Children.forEach(content, (child) => {
		found ||= child === dragHandle || (isValidElement<{ children?: ReactNode }>(child) && containsDragHandle(child.props.children, dragHandle));
	});
	return found;
}

// SAFETY: This adapter preserves BaseControl's runtime props while exposing its accepted children shape.
const TypedBaseControl = BaseControl as (props: ComponentProps<typeof BaseControl> & { children?: ReactNode }) => ReactNode;
/**
 * A component that allows re-ordering a list of items.
 *
 * @component
 * @param {DraggableListProps} props - Component props.
 *
 * @returns {JSX.Element} The DraggableList component.
 *
 * @example
 * <DraggableList
 * 	label='My draggable list'
 * 	items={items}
 * 	onChange={setItems}
 * >
 * 	{(item) => {
 * 		const { title, updateData } = item;
 *
 * 		return (
 * 			<DraggableListItem
 * 				label={title ?? 'New item'}
 * 				icon={myIcon}
 * 			>
 * 				<InputField
 * 					label='Title'
 * 					type='text'
 * 					value={title}
 * 					onChange={(value) => updateData({ title: value })}
 * 				/>
 * 			</DraggableListItem>
 * 		);
 * 	}}
 * </DraggableList>
 */
export const DraggableList = <TItem extends object>(props: Prettify<DraggableListProps<TItem>>) => {
	const {
		children,
		itemControlsPlacement,
		itemMenuOptions,
		items,
		onChange,
		icon,
		label,
		subtitle,
		help,
		actions,
		className,
		itemClassName,
		itemContainerClassName,
		dividers = true,
		onAfterItemRemove,
		hidden,
		...rest
	} = props;

	const normalizedItems = useMemo(() => (Array.isArray(items) ? items : []), [items]);

	if (items === undefined || items === null || !Array.isArray(items)) {
		console.warn(__("DraggableList: 'items' are not an array or are undefined!", 'eightshift-ui-components'));
	}

	const rows = useReorderableRows(normalizedItems);

	const getItemContext = (item: TItem, index: number): DraggableListRenderContext<TItem> => ({
		...item,
		updateData: (next) => onChange(normalizedItems.map((current, i) => (i === index ? { ...current, ...next } : current))),
		itemIndex: index,
		deleteItem: () => {
			onChange(normalizedItems.filter((_, i) => i !== index));
			onAfterItemRemove?.(item);
		},
	});

	if (hidden || !normalizedItems.length) {
		return null;
	}

	return (
		<TypedBaseControl
			icon={icon}
			label={label}
			subtitle={subtitle}
			help={help}
			actions={actions}
			className={clsx('es:w-full', className)}
			{...rest}
		>
			<ReorderableGrid
				rows={rows}
				label={getListLabel(label)}
				className={clsx(
					'es:flex es:flex-col es:[--es-uic-reorder-radius:var(--es-radius-4)]',
					!dividers && 'es:overridable:gap-2',
					'es:[&>[data-reorderable-row]:nth-child(1_of_[data-reorderable-row])]:[--es-uic-reorder-top-radius:var(--es-radius-8)]',
					'es:[&>[data-reorderable-row]:nth-last-child(1_of_[data-reorderable-row])]:[--es-uic-reorder-bottom-radius:var(--es-radius-8)]',
					itemContainerClassName,
				)}
				onReorder={onChange}
				dividers={dividers}
				itemControlsPlacement='custom'
				getRowLabel={(item, index) => {
					const content = children(getItemContext(item, index), {});
					if (isValidElement<ComponentProps<typeof DraggableListItem>>(content) && content.type === DraggableListItem) {
						return content.props.textValue || content.props.label;
					}
					return undefined;
				}}
				getItemMenuOptions={itemMenuOptions && (({ item }, index) => itemMenuOptions(getItemContext(item, index)))}
			>
				{({ item }, index, dragging, controls) => {
					const { dragHandle } = controls;
					const content = children(getItemContext(item, index), controls);
					const manuallyPlaced = itemControlsPlacement === 'custom' || (Boolean(dragHandle) && containsDragHandle(content, dragHandle));
					let rowContent = content;
					let needsOuterHandle = !manuallyPlaced;

					if (needsOuterHandle && !itemControlsPlacement && isValidElement<ComponentProps<typeof DraggableListItem>>(content) && content.type === DraggableListItem) {
						rowContent = cloneElement(content, {
							children: (
								<>
									{dragHandle}
									{content.props.children}
								</>
							),
						});
						needsOuterHandle = false;
					}

					return (
						<div
							className={clsx(
								'es:overridable:min-h-38',
								dragging &&
									'es:rounded-t-(--es-uic-reorder-top-radius,var(--es-radius-4)) es:rounded-b-(--es-uic-reorder-bottom-radius,var(--es-radius-4)) es:bg-color-900/6 es:inset-ring es:inset-ring-color-500',
								needsOuterHandle && 'es:flex es:items-center es:gap-4',
								itemClassName,
							)}
						>
							{!needsOuterHandle && rowContent}
							{needsOuterHandle && (
								<>
									{itemControlsPlacement === 'leading' && dragHandle}
									<div className='es:min-w-0 es:grow'>{rowContent}</div>
									{itemControlsPlacement !== 'leading' && dragHandle}
								</>
							)}
						</div>
					);
				}}
			</ReorderableGrid>
		</TypedBaseControl>
	);
};
