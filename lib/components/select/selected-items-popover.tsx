import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import type { CSSProperties, ReactNode } from 'react';
import { ReorderableGrid } from '../list/reorderable-grid';
import { Popover } from '../popover/popover';
import { RichLabel } from '../rich-label/rich-label';
import { getOptionKey, SelectReorderButton, type Primitive } from './shared';

type SelectedItemsPopoverProps<Item> = {
	items: Item[];
	onReorder: (items: Item[]) => void;
	getIcon: (item: Item) => ReactNode;
	hidden?: boolean;
	style: CSSProperties;
};

export const SelectedItemsPopover = <Item extends { value: Primitive; label: string; subtitle?: ReactNode }>({
	items,
	onReorder,
	getIcon,
	hidden,
	style,
}: SelectedItemsPopoverProps<Item>) => {
	const label = __('Selected items', 'eightshift-ui-components');

	return (
		<Popover.WithTrigger
			aria-label={label}
			trigger={<SelectReorderButton />}
			className='es:p-4'
			wrapperClassName='es:w-(--select-width) es:min-w-288'
			hidden={hidden || items.length < 2}
			style={style}
		>
			<div className='es:px-8 es:pt-6 es:pb-4 es:text-12 es:font-semibold es:text-gray-900'>{label}</div>
			<ReorderableGrid
				label={label}
				rows={items.map((item) => ({ id: getOptionKey(item.value), item }))}
				getRowLabel={(item) => item.label}
				onReorder={onReorder}
				itemControlsPlacement='custom'
				moveMenuInItem
				alwaysShowDragHandle
				className={clsx(
					'es:flex es:max-h-240 es:flex-col es:gap-px es:overflow-y-auto es:p-4 es:[--es-uic-reorder-radius:calc(var(--es-radius-12)-4px)]',
					'es:**:data-reorderable-row:ring-0! es:[&_[data-reorderable-row]:focus-visible]:inset-ring-2 es:[&_[data-reorderable-row]:focus-visible]:inset-ring-color-900',
					'es:[&_[data-reorderable-row]:focus-visible]:forced-colors:-outline-offset-2 es:[&_[data-reorderable-row]:focus-visible]:forced-colors:outline-[2px_solid_Highlight]',
					'es:[&_button]:ring-0! es:[&_button:not(:focus-visible)]:outline-hidden!',
					'es:[&_button:focus-visible]:outline-2 es:[&_button:focus-visible]:outline-offset-2 es:[&_button:focus-visible]:outline-color-900 es:[&_button:focus-visible]:outline-solid es:[&_button:focus-visible]:forced-colors:outline-[Highlight]',
				)}
			>
				{({ item }, _index, _dragging, { dragHandle, moveMenu }) => (
					<div className='es:flex es:items-center es:gap-4'>
						{dragHandle}
						<RichLabel
							icon={getIcon(item)}
							label={item.label}
							subtitle={item.subtitle}
							className='es:min-h-32 es:min-w-0 es:grow es:py-4'
							labelClassName='es:line-clamp-1 es:leading-16'
							subtitleClassName='es:line-clamp-1 es:leading-14'
							iconClassName='es:icon:size-16!'
						/>
						<div className='es:shrink-0 es:opacity-0 es:group-hover/reorderable-row:opacity-100 es:group-[:is(:focus-visible,:has(:focus-visible))]/reorderable-row:opacity-100 es:motion-safe:transition-opacity'>
							{moveMenu}
						</div>
					</div>
				)}
			</ReorderableGrid>
		</Popover.WithTrigger>
	);
};
