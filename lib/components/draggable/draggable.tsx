import { arrayMove } from '@dnd-kit/helpers';
import { RestrictToHorizontalAxis, RestrictToVerticalAxis } from '@dnd-kit/abstract/modifiers';
import { RestrictToElement } from '@dnd-kit/dom/modifiers';
import { DragDropProvider } from '@dnd-kit/react';
import { isSortable, useSortable } from '@dnd-kit/react/sortable';
import { __ } from '@wordpress/i18n';
import { type HTMLAttributes, type ReactNode, useCallback, useMemo, useRef } from 'react';
import { DraggableContext, type DraggableContextValue } from './draggable-context';
import { useReorderableRows } from '../list/use-reorderable-rows';
import type { Prettify } from '../../utilities/types';

type DragAxis = 'both' | 'horizontal' | 'vertical';

type ItemRef = (element: Element | null) => void;

type DraggableRenderContext<TItem extends object> = TItem & {
	updateData: (newValue: Partial<TItem>) => void;
	itemIndex: number;
	deleteItem: () => void;
};

type DraggableProps<TItem extends object> = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> & {
	children: (item: DraggableRenderContext<TItem>, controls: { itemRef?: ItemRef }) => ReactNode;
	/** Set to true to wrap each item in a sortable div. Otherwise, attach `itemRef` to the item's DOM root. Defaults to false. */
	itemWrapper?: boolean;
	/** Data to display in the list. */
	items?: TItem[] | null;
	/** Function to run when the items change. */
	onChange: (items: TItem[]) => void;
	/** If `true`, item reordering is disabled. */
	noReorder?: boolean;
	/** Which axis to allow dragging on. Defaults to `both`. */
	axis?: DragAxis;
	/** Function to run after an item is removed. */
	onAfterItemRemove?: (item: TItem) => void;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** Classes to pass to the component. */
	className?: string;
};

type SortableItemProps = {
	id: string;
	index: number;
	disabled?: boolean;
	axis: DragAxis;
	itemWrapper: boolean;
	children: (controls: { itemRef?: ItemRef }) => ReactNode;
};

type SortableModifier = typeof RestrictToElement | typeof RestrictToHorizontalAxis;

const SortableItem = ({ id, index, disabled, children, axis, itemWrapper }: SortableItemProps) => {
	const handleRef = useRef<HTMLDivElement | null>(null);
	const modifiers: SortableModifier[] = [RestrictToElement];

	if (axis === 'horizontal') {
		modifiers.push(RestrictToHorizontalAxis);
	} else if (axis === 'vertical') {
		modifiers.push(RestrictToVerticalAxis);
	}

	const { isDragSource, ref } = useSortable({
		id,
		index,
		type: 'item',
		modifiers,
		transition: { idle: true, duration: 400, easing: 'cubic-bezier(0, 0.55, 0.45, 1)' },
		handle: handleRef,
		disabled,
	});
	const status: DraggableContextValue['status'] = isDragSource ? 'dragging' : 'idle';

	const itemRef = useCallback((element: Element | null) => ref(element), [ref]);
	const content = children({ itemRef: itemWrapper ? undefined : itemRef });

	return (
		<DraggableContext.Provider value={{ handleRef, isDragSource, status }}>
			{itemWrapper && <div ref={ref}>{content}</div>}
			{!itemWrapper && content}
		</DraggableContext.Provider>
	);
};

/**
 * A component that allows re-ordering items freely.
 *
 * @component
 * @param {DraggableProps} props - Component props.
 *
 * @returns {JSX.Element} The Draggable component.
 *
 * @example
 * <Draggable
 * 	items={items}
 * 	onChange={setItems}
 * >
 * 	{(item, { itemRef }) => {
 * 		const { title } = item;
 *
 * 		return (
 * 			<div ref={itemRef}>
 * 				<DraggableHandle />
 * 				<span>{title}</span>
 * 			</div>
 * 		);
 * 	}}
 * </Draggable>
 */
export const Draggable = <TItem extends object>(props: Prettify<DraggableProps<TItem>>) => {
	const { children, items, itemWrapper = false, onChange, noReorder, axis = 'both', className, onAfterItemRemove, hidden, ...rest } = props;

	const normalizedItems = useMemo(() => (Array.isArray(items) ? items : []), [items]);

	if (items === undefined || items === null || !Array.isArray(items)) {
		console.warn(__("Draggable: 'items' are not an array or are undefined!", 'eightshift-ui-components'));
	}

	const rows = useReorderableRows(normalizedItems);

	if (hidden) {
		return null;
	}

	return (
		<div
			className={className}
			{...rest}
		>
			<DragDropProvider
				onDragEnd={({ canceled, operation: { source } }) => {
					if (canceled || !isSortable(source)) {
						return;
					}

					const { initialIndex, index } = source;
					if (initialIndex < 0 || initialIndex >= rows.length || index < 0 || index >= rows.length) {
						return;
					}

					onChange(arrayMove(normalizedItems, initialIndex, index));
				}}
			>
				{rows.map(({ id, item }, itemIndex) => (
					<SortableItem
						key={id}
						id={`item-${id}`}
						index={itemIndex}
						disabled={noReorder}
						axis={axis}
						itemWrapper={itemWrapper}
					>
						{(controls) =>
							children(
								{
									...item,
									updateData: (newValue) => onChange(normalizedItems.map((current, index) => (index === itemIndex ? { ...current, ...newValue } : current))),
									itemIndex,
									deleteItem: () => {
										onChange(normalizedItems.filter((_, index) => index !== itemIndex));
										onAfterItemRemove?.(item);
									},
								},
								controls,
							)
						}
					</SortableItem>
				))}
			</DragDropProvider>
		</div>
	);
};
