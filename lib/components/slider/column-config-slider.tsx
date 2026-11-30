import { __, sprintf } from '@wordpress/i18n';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, type ComponentProps, type PointerEvent, type ReactNode } from 'react';
import { useLocale } from 'react-aria';
import {
	Label,
	Slider as ReactAriaSlider,
	SliderOutput as ReactAriaSliderOutput,
	SliderThumb as ReactAriaSliderThumb,
	SliderTrack as ReactAriaSliderTrack,
} from 'react-aria-components';

import { chevronLeft, chevronRight } from '../../icons/internal';
import { BaseControl } from '../base-control/base-control';
import { getColumnConfigOutputText } from './utils';
import type { Prettify } from '../../utilities/types';
import { fieldFocus } from '../input-field/styles';

type ColumnConfigValue = [number, number];

type ColumnConfigSliderProps = Omit<ComponentProps<typeof ReactAriaSlider>, 'children' | 'className' | 'orientation' | 'value' | 'onChange' | 'onChangeEnd'> & {
	/** Icon to display within the slider. */
	icon?: ReactNode;
	/** The help text shown below the slider. */
	help?: ReactNode;
	/** The label of the slider. */
	label?: ReactNode;
	/** Actions to display next to the label. */
	actions?: ReactNode;
	/** The subtitle of the slider. */
	subtitle?: ReactNode;
	/** Number of columns. Defaults to `12`. */
	columns?: number;
	/** If `true`, the width thumb is disabled. */
	disableWidth?: boolean;
	/** If `true`, the offset thumb is disabled. */
	disableOffset?: boolean;
	/** If `true`, the outer columns are displayed with a special icons instead of the column numbers. Other numbers are offset by 1. */
	showOuterAsGutter?: boolean;
	/** The current value of the slider. */
	value: ColumnConfigValue;
	/** Function to run when the value changes. */
	onChange: (value: ColumnConfigValue) => void;
	/** Function to run when the value change ends. */
	onChangeEnd?: (value: ColumnConfigValue) => void;
	/** If `true`, the slider is disabled. */
	disabled?: boolean;
	/** Additional classes to pass to the label. */
	labelClassName?: string;
	/** @deprecated Sliders now use a single surface style. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

type ColumnConfigSliderOutputProps = {
	/** If `true`, the outer columns are displayed with a special icons instead of the column numbers. Other numbers are offset by 1. */
	showOuterAsGutter?: boolean;
};

const isNumberValue = <T,>(value: T): value is T & number => Object.prototype.toString.call(value) === '[object Number]';

const getColumnConfigValue = (value: number | number[]): ColumnConfigValue | null => {
	if (!Array.isArray(value) || value.length !== 2) {
		return null;
	}

	const [startValue, endValue] = value;

	if (!isNumberValue(startValue) || !isNumberValue(endValue)) {
		return null;
	}

	return [startValue, endValue];
};

/**
 * A two-thumb slider for selecting a range of columns.
 *
 * @component
 * @param {ColumnConfigSliderProps} props - Component props.
 *
 * @returns {JSX.Element} The ColumnConfigSlider component.
 *
 * @example
 * <ColumnConfigSlider
 * 	label='My slider'
 * 	value={sliderValue}
 * 	onChange={setSliderValue}
 * />
 */
export const ColumnConfigSlider = (props: Prettify<ColumnConfigSliderProps>) => {
	const {
		icon,
		help,
		label,
		actions,
		subtitle,
		columns = 12,
		disableWidth,
		disableOffset,
		showOuterAsGutter,
		value,
		onChange,
		onChangeEnd,
		disabled,
		labelClassName,
		flat: _flat,
		hidden,
		...other
	} = props;

	const { direction } = useLocale();
	const drag = useRef<{ pointerId: number; x: number; columnWidth: number; initial: ColumnConfigValue; latest: ColumnConfigValue } | null>(null);

	if (hidden) {
		return null;
	}

	const markerData = Array.from({ length: columns }, (_, index) => index + 1);
	const thumbLabels = [__('Start column', 'eightshift-ui-components'), __('End column', 'eightshift-ui-components')];
	const rangeWidth = value[1] - value[0] + 1;
	const rangeMin = other.minValue ?? 1;
	const rangeMax = (other.maxValue ?? columns) - rangeWidth + 1;
	const canMove = !disabled && !other.isDisabled && !disableOffset && !disableWidth && rangeMax > rangeMin;
	const moveRange = (initial: ColumnConfigValue, start: number): ColumnConfigValue => {
		const nextStart = Math.max(rangeMin, Math.min(rangeMax, start));
		return [nextStart, initial[1] + nextStart - initial[0]];
	};
	const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
		const gesture = drag.current;
		if (gesture?.pointerId !== event.pointerId) return;
		drag.current = null;
		if (gesture.latest !== gesture.initial) onChangeEnd?.(gesture.latest);
	};

	return (
		<ReactAriaSlider
			value={value}
			onChange={(nextValue) => {
				const columnConfigValue = getColumnConfigValue(nextValue);

				if (!columnConfigValue) {
					return;
				}

				onChange(columnConfigValue);
			}}
			minValue={1}
			maxValue={columns}
			step={1}
			isDisabled={disabled}
			orientation='horizontal'
			className='es:w-full'
			onChangeEnd={(nextValue) => {
				const columnConfigValue = getColumnConfigValue(nextValue);

				if (!columnConfigValue || !onChangeEnd) {
					return;
				}

				onChangeEnd(columnConfigValue);
			}}
			{...other}
		>
			<BaseControl
				icon={icon}
				label={label}
				subtitle={subtitle}
				help={help}
				actions={
					<>
						{actions}

						<ColumnConfigSliderOutput showOuterAsGutter={showOuterAsGutter} />
					</>
				}
				labelAs={Label}
				className={labelClassName}
				controlContainerClassName='es:flex es:items-center es:gap-10 es:space-y-0!'
			>
				<ReactAriaSliderTrack
					className='es:isolate es:grid es:h-40 es:w-full es:grid-rows-1 es:rounded-8 es:bg-gray-200/50 es:inset-ring es:inset-ring-gray-400/50 es:has-dragging:cursor-grabbing'
					style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
				>
					{({ state }) => (
						<>
							{markerData.map((column) => (
								<div
									key={column}
									aria-hidden='true'
									className={clsx(
										'es:pointer-events-none es:row-1 es:m-2 es:grid es:min-w-0 es:place-items-center es:overflow-hidden es:rounded-6 es:text-10 es:tabular-nums es:inset-ring es:motion-safe:transition-colors es:forced-colors:border es:icon:size-10',
										column >= value[0] &&
											column <= value[1] &&
											'es:bg-color-200 es:bg-linear-to-b es:from-color-100 es:to-color-300 es:font-medium es:text-color-1400 es:inset-ring-color-600 es:forced-colors:border-[Highlight] es:forced-colors:bg-none es:forced-colors:text-[Highlight]',
										(column < value[0] || column > value[1]) && 'es:bg-canvas/65 es:text-gray-1100 es:inset-ring-gray-400/65',
										state.isDisabled && 'es:opacity-50',
									)}
									style={{ gridColumn: column }}
								>
									{showOuterAsGutter && column === 1 && chevronLeft}
									{showOuterAsGutter && column === columns && column !== 1 && chevronRight}
									{(!showOuterAsGutter || (column > 1 && column < columns)) && column - (showOuterAsGutter ? 1 : 0)}
								</div>
							))}

							{canMove && (
								<div
									role='slider'
									tabIndex={0}
									aria-label={__('Move column range', 'eightshift-ui-components')}
									aria-valuemin={rangeMin}
									aria-valuemax={rangeMax}
									aria-valuenow={value[0]}
									aria-valuetext={getColumnConfigOutputText(columns, value[0], rangeWidth, showOuterAsGutter)}
									className={clsx('es:relative es:z-10 es:row-1 es:mx-px es:cursor-grab es:touch-none es:rounded-6 es:outline-hidden es:active:cursor-grabbing', fieldFocus)}
									style={{ gridColumn: `${value[0]} / span ${rangeWidth}` }}
									onPointerDown={(event) => {
										event.stopPropagation();
										if (!event.isPrimary || event.button !== 0) return;
										event.preventDefault();
										const target = event.currentTarget;
										const columnWidth = (target.parentElement?.getBoundingClientRect().width ?? 0) / columns;
										if (!columnWidth) return;
										target.setPointerCapture(event.pointerId);
										drag.current = { pointerId: event.pointerId, x: event.clientX, columnWidth, initial: value, latest: value };
									}}
									onTouchStart={(event) => event.stopPropagation()}
									onPointerMove={(event) => {
										const gesture = drag.current;
										if (gesture?.pointerId !== event.pointerId) return;
										const delta = ((event.clientX - gesture.x) / gesture.columnWidth) * (direction === 'rtl' ? -1 : 1);
										const next = moveRange(gesture.initial, gesture.initial[0] + Math.round(delta / state.step) * state.step);
										if (next[0] === gesture.latest[0]) return;
										gesture.latest = next;
										onChange(next);
									}}
									onLostPointerCapture={finishDrag}
									onKeyDown={(event) => {
										if (event.altKey || event.ctrlKey || event.metaKey) return;
										let start = value[0];
										const inlineStep = direction === 'rtl' ? -state.step : state.step;
										switch (event.key) {
											case 'ArrowLeft':
												start -= inlineStep;
												break;
											case 'ArrowRight':
												start += inlineStep;
												break;
											case 'ArrowDown':
												start -= state.step;
												break;
											case 'ArrowUp':
												start += state.step;
												break;
											case 'Home':
												start = rangeMin;
												break;
											case 'End':
												start = rangeMax;
												break;
											default:
												return;
										}
										event.preventDefault();
										const next = moveRange(value, start);
										if (next[0] === value[0]) return;
										onChange(next);
										onChangeEnd?.(next);
									}}
								/>
							)}

							{state.values.map((_, index) => {
								const startValue = state.values[0] ?? 1;
								const endValue = state.values[1] ?? columns;
								const currentValue = state.values[index] ?? (index === 0 ? startValue : endValue);
								let gridColumn = `${currentValue - (index === 0 ? 1 : 0)} / span 2`;

								if (index === 0 && startValue === 1) {
									gridColumn = '1';
								}

								if (index === 1 && endValue === columns) {
									gridColumn = `${columns}`;
								}

								return (
									<ReactAriaSliderThumb
										key={index}
										index={index}
										aria-label={thumbLabels[index]}
										isDisabled={(index === 0 && disableOffset) || (index === 1 && disableWidth)}
										className={clsx(
											'es:z-20 es:grid es:h-24 es:w-12 es:cursor-ew-resize es:place-items-center es:rounded-6 es:bg-canvas es:text-gray-1000 es:shadow-xs es:inset-ring es:inset-ring-color-600 es:outline-hidden es:hover:text-color-1400 es:disabled:opacity-50 es:forced-colors:border es:forced-colors:shadow-none',
											fieldFocus,
											'es:relative! es:inset-auto! es:row-1 es:transform-none! es:self-center',
											index === 0 && disableOffset && 'es:hidden',
											index === 1 && disableWidth && 'es:hidden',
											index === 0 && startValue === 1 && 'es:justify-self-start',
											index === 0 && startValue > 1 && 'es:justify-self-center',
											index === 1 && endValue < columns && 'es:justify-self-center',
											index === 1 && endValue === columns && 'es:justify-self-end',
										)}
										style={{
											gridColumn,
										}}
									>
										<span
											aria-hidden='true'
											className='es:pointer-events-none es:h-10 es:w-4 es:border-x es:border-current'
										/>
										<AnimatePresence>
											{index === state.focusedThumb ? (
												<motion.div
													className={clsx(
														'es:absolute es:bottom-full es:left-1/2 es:mb-4 es:h-24 es:w-fit es:min-w-20 es:-translate-x-1/2 es:text-nowrap',
														'es:bg-gray-100/80 es:text-gray-1100',
														'es:backdrop-blur-xs',
														'es:text-12 es:leading-none',
														'es:rounded-8 es:px-8 es:py-4',
														'es:text-center',
														'es:line-clamp-1',
														'es:flex es:items-center es:justify-center es:gap-4',
														'es:shadow-sm',
														showOuterAsGutter && 'es:icon:size-8 es:icon:stroke-3',
													)}
													initial={{ y: 2, opacity: 0, scale: 0.85 }}
													animate={{ y: 0, opacity: 1, scale: 1 }}
													exit={{ y: 2, opacity: 0, scale: 0.85 }}
												>
													{index === 0 && showOuterAsGutter && startValue > 1 ? sprintf(__('From %d', 'eightshfit-ui-components'), currentValue - 1) : null}
													{index === 0 && showOuterAsGutter && startValue === 1 ? __('From start gutter', 'eightshfit-ui-components') : null}
													{index === 1 && showOuterAsGutter && endValue < columns ? sprintf(__('To %d', 'eightshfit-ui-components'), currentValue) : null}
													{index === 1 && showOuterAsGutter && endValue === columns ? __('To end gutter', 'eightshfit-ui-components') : null}
													{!showOuterAsGutter && index === 0 ? (
														<>
															{startValue > 1 ? sprintf(__('From %d', 'eightshfit-ui-components'), currentValue) : null}
															{startValue === 1 ? __('From start', 'eightshfit-ui-components') : null}
														</>
													) : null}
													{!showOuterAsGutter && index === 1 ? (
														<>
															{endValue < columns ? sprintf(__('To %d', 'eightshfit-ui-components'), currentValue) : null}
															{endValue === columns ? __('To end', 'eightshfit-ui-components') : null}
														</>
													) : null}
												</motion.div>
											) : null}
										</AnimatePresence>
									</ReactAriaSliderThumb>
								);
							})}
						</>
					)}
				</ReactAriaSliderTrack>
			</BaseControl>
		</ReactAriaSlider>
	);
};

/**
 * The output for the ColumnConfigSlider component.
 *
 * Meant to be used within the ColumnConfigSlider component, e.g in help or actions.
 *
 * @component
 * @param {ColumnConfigSliderOutputProps} props - Component props.
 *
 * @returns {JSX.Element} The ColumnConfigSliderOutput component.
 *
 * @example
 * <ColumnConfigSliderOutput />
 */
export const ColumnConfigSliderOutput = ({ showOuterAsGutter }: Prettify<ColumnConfigSliderOutputProps>) => (
	<ReactAriaSliderOutput className={clsx('es:text-xs es:text-gray-1000 es:tabular-nums')}>
		{({ state }) => {
			const columns = state.getThumbMaxValue(1);
			const offset = parseInt(state.getThumbValueLabel(0), 10);
			const endOffset = parseInt(state.getThumbValueLabel(1), 10);
			const width = endOffset - offset + 1;

			return getColumnConfigOutputText(columns, offset, width, showOuterAsGutter);
		}}
	</ReactAriaSliderOutput>
);
