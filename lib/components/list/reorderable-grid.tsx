import { arrayMove } from '@dnd-kit/helpers';
import { __, sprintf } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useContext, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, ButtonContext, Checkbox, CheckboxContext, DropIndicator, GridList, GridListItem, useDragAndDrop, type Key, type Selection } from 'react-aria-components';
import { arrowDown, arrowUp, check, moreH, reorderGrabberV } from '../../icons/internal';
import { isString } from '../../utilities/es-dash';
import { Menu, MenuItem, MenuSeparator } from '../menu/menu';

export const getListLabel = (label: ReactNode) => (isString(label) && label ? label : __('Reorderable items', 'eightshift-ui-components'));

export const rowMenuVisibilityClass =
	'es:group-hover/reorderable-row:opacity-100! es:group-[:focus-within]/reorderable-row:opacity-100! es:has-aria-expanded:opacity-100! es:motion-safe:transition-opacity es:pointer-fine:opacity-0 es:any-pointer-coarse:opacity-100!';

const interactiveDragOrigins =
	'a[href], button, input, select, textarea, label, summary, [contenteditable]:not([contenteditable="false"]), [tabindex], [role="button"], [role="link"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"], [role="textbox"], [role="combobox"], [role="spinbutton"], [role="menuitem"], [data-no-row-drag]';

type Row<Item> = { id: string; item: Item };
const emptySelection = new Set<Key>();

export type ListItemControls = { dragHandle?: ReactNode; selectionCheckbox?: ReactNode; moveActions?: ReactNode; moveMenu?: ReactNode };
export type ItemControlsPlacement = 'leading' | 'custom';

const RowControls = ({
	label,
	selecting,
	dragDisabled,
	move,
	moveMenuInItem,
	menuOptions,
	alwaysShowDragHandle,
	children,
}: {
	label: string;
	selecting: boolean;
	dragDisabled?: boolean;
	move?: { up?: () => void; down?: () => void };
	moveMenuInItem?: boolean;
	menuOptions?: ReactNode;
	alwaysShowDragHandle?: boolean;
	children: (controls: ListItemControls) => ReactNode;
}) => {
	// Item headers can install their own button contexts. Keep the grid's slots when controls move into them.
	const buttonContext = useContext(ButtonContext);
	const checkboxContext = useContext(CheckboxContext);
	const moveActions = move && (
		<>
			<MenuItem
				icon={arrowUp}
				disabled={!move.up}
				onClick={move.up}
			>
				{__('Move up', 'eightshift-ui-components')}
			</MenuItem>
			<MenuItem
				icon={arrowDown}
				disabled={!move.down}
				onClick={move.down}
			>
				{__('Move down', 'eightshift-ui-components')}
			</MenuItem>
		</>
	);
	const menuLabel = menuOptions ? __('Item options for %s', 'eightshift-ui-components') : __('Reorder options for %s', 'eightshift-ui-components');
	const moveLabel = sprintf(menuLabel, label);
	const moveMenu = (move || menuOptions) && (
		<Menu
			triggerIcon={moreH}
			tooltip={moveLabel}
			aria-label={moveLabel}
			triggerProps={{ type: 'ghost', 'aria-label': moveLabel }}
		>
			{moveActions}
			{moveActions && menuOptions && <MenuSeparator />}
			{menuOptions}
		</Menu>
	);
	const dragHandle = (
		<span className={clsx('es:flex es:shrink-0 es:items-center es:gap-4', selecting && 'es:hidden!')}>
			<ButtonContext.Provider value={buttonContext}>
				<Button
					hidden={selecting || dragDisabled}
					slot='drag'
					data-row-drag-handle
					aria-label={`${__('Reorder', 'eightshift-ui-components')}: ${label}`}
					isDisabled={dragDisabled}
					className={clsx(
						'es:grid es:size-32 es:shrink-0 es:cursor-grab es:place-items-center es:rounded-6 es:text-gray-900 es:hover:bg-gray-200 es:focus-visible:ring-2 es:focus-visible:ring-color-900/40 es:disabled:cursor-default es:disabled:opacity-40 es:icon:size-16',
						'es:group-focus-within/reorderable-row:opacity-100! es:group-hover/reorderable-row:opacity-100! es:focus:opacity-100! es:motion-safe:transition-opacity',
						dragDisabled && 'es:hidden!',
						!alwaysShowDragHandle && moveMenuInItem && 'es:opacity-0 es:group-dragging/reorderable-row:opacity-100!',
						!alwaysShowDragHandle && !moveMenuInItem && 'es:pointer-fine:opacity-0 es:any-pointer-coarse:opacity-100!',
					)}
				>
					{reorderGrabberV}
				</Button>
			</ButtonContext.Provider>
			{!moveMenuInItem && moveMenu && <span className={rowMenuVisibilityClass}>{moveMenu}</span>}
		</span>
	);
	const selectionCheckbox = selecting && (
		<CheckboxContext.Provider value={checkboxContext}>
			<Checkbox
				slot='selection'
				aria-label={__('Select', 'eightshift-ui-components')}
				className='es:group/selection es:grid es:size-32 es:shrink-0 es:cursor-pointer es:place-items-center'
			>
				<span className='es:grid es:size-20 es:place-items-center es:rounded-4 es:inset-ring es:inset-ring-gray-400 es:group-focus-visible/selection:ring-2 es:group-focus-visible/selection:ring-color-900/40 es:group-selected/selection:bg-color-1000 es:group-selected/selection:text-white es:group-selected/selection:inset-ring-color-1100 es:icon:size-14'>
					<span
						aria-hidden='true'
						className='es:invisible es:group-selected/selection:visible'
					>
						{check}
					</span>
				</span>
			</Checkbox>
		</CheckboxContext.Provider>
	);
	return children({ dragHandle, selectionCheckbox, moveActions, moveMenu });
};

type ReorderableGridProps<Item> = {
	rows: Row<Item>[];
	label: string;
	className?: string;
	dividers?: boolean;
	onReorder: (items: Item[]) => void;
	enteringItem?: Item;
	moveMenuInItem?: boolean;
	alwaysShowDragHandle?: boolean;
	itemControlsPlacement?: ItemControlsPlacement;
	selection?: { keys: Set<Key>; onChange: (selection: Selection) => void };
	getItemMenuOptions?: (row: Row<Item>, index: number) => ReactNode;
	getRowLabel?: (item: Item, index: number) => string | undefined;
	isDragDisabled?: (id: string) => boolean;
	children: (row: Row<Item>, index: number, dragging: boolean, controls: ListItemControls) => ReactNode;
};

export const ReorderableGrid = <Item extends object>({
	rows,
	label,
	className,
	dividers,
	onReorder,
	enteringItem,
	moveMenuInItem,
	alwaysShowDragHandle,
	itemControlsPlacement = 'leading',
	selection,
	getRowLabel,
	getItemMenuOptions,
	isDragDisabled,
	children,
}: ReorderableGridProps<Item>) => {
	const gridRef = useRef<HTMLDivElement>(null);
	const pointerType = useRef('');
	const dragMeasurement = useRef<{ height: number; gap: number } | null>(null);
	const [mouseDrag, setMouseDrag] = useState<{ height: number; gap: number } | null>(null);
	const blockedDragRow = useRef<Element | null>(null);
	const [announcement, setAnnouncement] = useState('');
	const reducedMotion = useReducedMotion();
	const dropType = `application/x-eightshift-row-${useId().replaceAll(':', '').toLowerCase()}`;
	const getLabel = (item: Item, index: number) => getRowLabel?.(item, index) || `${__('Item', 'eightshift-ui-components')} ${index + 1}`;
	const { dragAndDropHooks } = useDragAndDrop({
		isDisabled: Boolean(selection),
		getItems: (keys) => rows.filter(({ id }) => keys.has(id) && !isDragDisabled?.(id)).map(({ id }) => ({ [dropType]: id })),
		acceptedDragTypes: [dropType],
		getAllowedDropOperations: () => ['move'],
		onDragStart: () => setMouseDrag(dragMeasurement.current),
		onDragEnd: () => {
			dragMeasurement.current = null;
			setMouseDrag(null);
		},
		onReorder: ({ keys, target }) => {
			const moving = rows.filter(({ id }) => keys.has(id) && !isDragDisabled?.(id));
			const remaining = rows.filter((row) => !moving.includes(row));
			const index = remaining.findIndex(({ id }) => id === target.key);
			if (!moving.length || index < 0) {
				return;
			}
			remaining.splice(index + Number(target.dropPosition === 'after'), 0, ...moving);
			onReorder(remaining.map(({ item }) => item));
		},
		renderDragPreview: ([dragged]) => {
			const index = rows.findIndex(({ id }) => id === dragged?.[dropType]);
			const row = rows[index];

			return (
				<div className='es:flex es:max-w-224 es:items-center es:gap-6 es:rounded-8 es:bg-color-200 es:px-10 es:py-6 es:text-sm es:font-medium es:text-color-1400 es:icon:size-16 es:icon:shrink-0'>
					{reorderGrabberV}
					<span className='es:truncate'>{row ? getLabel(row.item, index) : __('Reorder', 'eightshift-ui-components')}</span>
				</div>
			);
		},
		renderDropIndicator: (target) => {
			if (mouseDrag) {
				return (
					<DropIndicator
						target={target}
						className='es:pointer-events-none es:shrink-0 es:rounded-(--es-uic-reorder-radius,var(--es-radius-16)) es:bg-color-200 es:inset-ring es:inset-ring-color-500'
					>
						<div
							aria-hidden='true'
							data-reorder-placeholder
							style={{ height: mouseDrag.height }}
						/>
					</DropIndicator>
				);
			}

			return (
				<DropIndicator
					target={target}
					className='es:relative es:z-10 es:h-0 es:outline-hidden es:drop-target:after:absolute es:drop-target:after:inset-x-0 es:drop-target:after:-top-px es:drop-target:after:h-2 es:drop-target:after:rounded-full es:drop-target:after:bg-color-900'
				/>
			);
		},
	});

	const gridStyle: (CSSProperties & { '--reorder-row-gap': string }) | undefined = mouseDrag ? { '--reorder-row-gap': `${mouseDrag.gap}px` } : undefined;

	const moveRow = (from: number, to: number, label: string) => {
		onReorder(
			arrayMove(
				rows.map(({ item }) => item),
				from,
				to,
			),
		);
		setAnnouncement(sprintf(__('%1$s moved to position %2$d of %3$d.', 'eightshift-ui-components'), label, to + 1, rows.length));
	};

	return (
		<div
			className='es:contents'
			onPointerDownCapture={({ target, pointerType: type }) => {
				pointerType.current = type;
				dragMeasurement.current = null;
				blockedDragRow.current = null;
				if (target instanceof Element) {
					const row = target.closest('[data-reorderable-row]');
					const control = target.closest(interactiveDragOrigins);
					if (row && control && row !== control && row.contains(control) && !target.closest('[data-row-drag-handle]')) {
						blockedDragRow.current = row;
					}
				}
			}}
			onDragStartCapture={(event) => {
				const { target } = event;
				if (!(target instanceof Element)) {
					return;
				}
				const row = target.closest('[data-reorderable-row]');
				if (row && target === row && (row === blockedDragRow.current || row.hasAttribute('data-row-drag-disabled'))) {
					event.preventDefault();
					return;
				}
				const grid = gridRef.current;
				if (pointerType.current === 'mouse' && row === target && grid && row.closest('[role="grid"]') === grid) {
					dragMeasurement.current = { height: row.getBoundingClientRect().height, gap: Number.parseFloat(getComputedStyle(grid).rowGap) || 0 };
				}
			}}
		>
			<div
				role='status'
				className='es:sr-only'
			>
				{announcement}
			</div>
			<GridList
				ref={gridRef}
				keyboardNavigationBehavior='tab'
				disallowTypeAhead
				aria-label={label}
				style={gridStyle}
				className={clsx(
					'es:w-full es:outline-hidden',
					mouseDrag && 'es:group/reorder-grid',
					dividers &&
						'es:overridable:gap-5 es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:pointer-events-none es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:absolute es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:inset-x-0 es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:-top-3 es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:border-bs es:[&>[data-reorderable-row]~[data-reorderable-row]]:before:border-gray-400/40',
					className,
				)}
				dragAndDropHooks={dragAndDropHooks}
				selectionMode={selection ? 'multiple' : 'none'}
				selectedKeys={selection?.keys ?? emptySelection}
				onSelectionChange={selection?.onChange}
			>
				{rows.map((row, index) => {
					const rowLabel = getLabel(row.item, index);
					return (
						<GridListItem
							id={row.id}
							key={row.id}
							textValue={rowLabel}
							data-reorderable-row
							data-row-drag-disabled={isDragDisabled?.(row.id) || undefined}
							className={clsx(
								'es:group es:group/reorderable-row es:relative es:w-full es:rounded-t-(--es-uic-reorder-top-radius,var(--es-uic-reorder-radius,var(--es-radius-12))) es:rounded-b-(--es-uic-reorder-bottom-radius,var(--es-uic-reorder-radius,var(--es-radius-12))) es:outline-hidden es:focus-visible:ring-2 es:focus-visible:ring-color-900/40',
								mouseDrag &&
									'es:group-has-[>[data-drop-target]>[role=gridcell]>[data-reorder-placeholder]]/reorder-grid:dragging:-mbe-(--reorder-row-gap) es:group-has-[>[data-drop-target]>[role=gridcell]>[data-reorder-placeholder]]/reorder-grid:dragging:h-0 es:group-has-[>[data-drop-target]>[role=gridcell]>[data-reorder-placeholder]]/reorder-grid:dragging:overflow-hidden es:group-has-[>[data-drop-target]>[role=gridcell]>[data-reorder-placeholder]]/reorder-grid:dragging:opacity-0',
							)}
						>
							{({ isDragging }) => (
								<motion.div
									onDragStart={(event) => {
										// Keep native drags from nested controls out of the grid's drag handler.
										if (blockedDragRow.current && event.target instanceof Element && event.target.closest('[data-reorderable-row]') === blockedDragRow.current) {
											event.stopPropagation();
										}
									}}
									layout={reducedMotion ? false : 'position'}
									transition={{ layout: { type: 'spring', stiffness: 430, damping: 36 } }}
									className={clsx('es:flex es:items-start es:gap-4 es:motion-safe:transition-opacity', isDragging && 'es:opacity-50')}
								>
									<RowControls
										label={rowLabel}
										selecting={Boolean(selection)}
										dragDisabled={isDragDisabled?.(row.id)}
										moveMenuInItem={moveMenuInItem}
										menuOptions={getItemMenuOptions?.(row, index)}
										alwaysShowDragHandle={alwaysShowDragHandle}
										move={
											!selection && rows.length > 1 && !isDragDisabled?.(row.id)
												? {
														up: index > 0 ? () => moveRow(index, index - 1, rowLabel) : undefined,
														down: index < rows.length - 1 ? () => moveRow(index, index + 1, rowLabel) : undefined,
													}
												: undefined
										}
									>
										{(controls) => (
											<>
												{itemControlsPlacement === 'leading' && (
													<>
														{controls.selectionCheckbox}
														{controls.dragHandle}
													</>
												)}
												<motion.div
													className='es:min-w-0 es:grow'
													initial={!reducedMotion && row.item === enteringItem && { opacity: 0, y: -6 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ duration: 0.2, ease: 'easeOut' }}
												>
													{children(row, index, Boolean(isDragging), itemControlsPlacement === 'custom' ? controls : {})}
												</motion.div>
											</>
										)}
									</RowControls>
								</motion.div>
							)}
						</GridListItem>
					);
				})}
			</GridList>
		</div>
	);
};
