import { __, sprintf } from '@wordpress/i18n';
import { clsx } from 'clsx';
import type { PointerEvent, ReactNode } from 'react';
import { position3x3CenterCenter } from '../../icons/internal';
import { BaseControl } from '../base-control/base-control';
import { fieldSurface } from '../input-field/styles';
import { NumberPicker } from '../number-picker/number-picker';
import { Popover } from '../popover/popover';
import { sliderThumbSurface } from '../slider/styles';

export type PointValue = { x: number; y: number };

type PointProps = {
	value: PointValue;
	onChange: (value: PointValue) => void;
	label?: ReactNode;
	/** Optional icon beside the field label. */
	icon?: ReactNode;
	'aria-label'?: string;
	disabled?: boolean;
	hidden?: boolean;
};

const coordinate = (value: number) => Math.min(100, Math.max(0, Math.round(Number.isFinite(value) ? value : 0)));

/** Pick a point on a plane, with both coordinates ranging from 0 to 100. */
export const Point = ({ value, onChange, label, icon, 'aria-label': ariaLabel, disabled, hidden }: PointProps) => {
	if (hidden) return null;

	const name = ariaLabel ?? __('Position', 'eightshift-ui-components');
	const x = coordinate(value.x);
	const y = coordinate(value.y);
	const tooltip = sprintf(__('X: %1$d%%, Y: %2$d%%', 'eightshift-ui-components'), x, y);
	const update = (nextX: number, nextY: number) => {
		const next = { x: coordinate(nextX), y: coordinate(nextY) };
		if (next.x !== x || next.y !== y) onChange(next);
	};
	const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
		const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
		if (width > 0 && height > 0) update(((event.clientX - left) / width) * 100, ((event.clientY - top) / height) * 100);
	};

	return (
		<BaseControl
			label={label}
			icon={icon}
			inline
		>
			<Popover.WithTrigger
				showArrow
				triggerButtonIcon={position3x3CenterCenter}
				triggerButtonProps={{ 'aria-label': name, tooltip, disabled }}
			>
				<div
					aria-hidden='true'
					className={clsx(fieldSurface, 'es:relative es:aspect-square es:w-full es:cursor-crosshair es:touch-none es:select-none')}
					onPointerDown={(event) => {
						if (disabled || !event.isPrimary || event.button !== 0) return;
						event.currentTarget.setPointerCapture(event.pointerId);
						updateFromPointer(event);
					}}
					onPointerMove={(event) => {
						if (!disabled && event.currentTarget.hasPointerCapture(event.pointerId)) updateFromPointer(event);
					}}
				>
					<div className='es:pointer-events-none es:absolute es:inset-0 es:rounded-[inherit] es:bg-[radial-gradient(circle,var(--es-uic-gray-700)_0.75px,transparent_1px)] es:mask-[radial-gradient(closest-side,#000_45%,#0004_100%)] es:bg-size-[8px_8px] es:bg-position-[calc(50%+4px)_calc(50%+4px)] es:forced-colors:hidden' />
					<div className='es:pointer-events-none es:absolute es:inset-x-0 es:top-1/2 es:-translate-y-1/2 es:border-t es:border-gray-500/50 es:forced-colors:border-[CanvasText]' />
					<div className='es:pointer-events-none es:absolute es:inset-y-0 es:left-1/2 es:-translate-x-1/2 es:border-l es:border-gray-500/50 es:forced-colors:border-[CanvasText]' />
					<div
						className={clsx(sliderThumbSurface(Boolean(disabled)), 'es:pointer-events-none es:absolute es:-translate-1/2')}
						style={{ left: `${x}%`, top: `${y}%` }}
					/>
				</div>
				<div className='es:mt-8 es:grid es:grid-cols-[repeat(2,minmax(min-content,1fr))] es:gap-8 es:**:[[slot=prefix]]:font-medium es:**:[[slot=prefix]]:text-inherit!'>
					<NumberPicker
						aria-label={__('Horizontal position (percent)', 'eightshift-ui-components')}
						className='es:min-w-full es:justify-between'
						prefix={__('X', 'eightshift-ui-components')}
						suffix='%'
						hideStepper
						value={x}
						min={0}
						max={100}
						onChange={(next) => update(next, y)}
						disabled={disabled}
					/>
					<NumberPicker
						aria-label={__('Vertical position (percent)', 'eightshift-ui-components')}
						className='es:min-w-full es:justify-between'
						prefix={__('Y', 'eightshift-ui-components')}
						suffix='%'
						hideStepper
						value={y}
						min={0}
						max={100}
						onChange={(next) => update(x, next)}
						disabled={disabled}
					/>
				</div>
			</Popover.WithTrigger>
		</BaseControl>
	);
};
