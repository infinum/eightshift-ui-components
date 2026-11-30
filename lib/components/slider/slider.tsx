import { __ } from '@wordpress/i18n';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type CSSProperties, type ComponentProps, type ReactNode } from 'react';
import {
	Label,
	Slider as ReactAriaSlider,
	SliderOutput as ReactAriaSliderOutput,
	SliderThumb as ReactAriaSliderThumb,
	SliderTrack as ReactAriaSliderTrack,
} from 'react-aria-components';

import { BaseControl } from '../base-control/base-control';
import { NumberPicker } from '../number-picker/number-picker';
import { HStack } from '../layout/hstack';
import { generateMarkers } from './utils';
import type { Prettify } from '../../utilities/types';
import { sliderThumbSurface, sliderTrackSurface } from './styles';

type SliderValue = number | number[];
type SliderMarkerType = true | 'dots' | 'lines' | Record<string, ReactNode>;

type SliderProps = Omit<
	ComponentProps<typeof ReactAriaSlider>,
	'children' | 'className' | 'orientation' | 'value' | 'onChange' | 'onChangeEnd' | 'isDisabled' | 'minValue' | 'maxValue'
> & {
	/** Icon to display within the slider. */
	icon?: ReactNode;
	/** The label of the slider. */
	label?: ReactNode;
	/** The subtitle of the slider. */
	subtitle?: ReactNode;
	/** The help text shown below the slider. */
	help?: ReactNode;
	/** Actions to display next to the label. */
	actions?: ReactNode;
	/** The minimum value of the slider. Defaults to `0`. */
	min?: number;
	/** The maximum value of the slider. Defaults to `100`. */
	max?: number;
	/** The step value of the slider. Defaults to `1`. */
	step?: number;
	/** The starting point of the slider. */
	startPoint?: number | null;
	/** The markers to display on the slider. If `true`, markers are auto-generated, with labels. If set to `dots`, markers are auto-generated, but do not show labels next to dots. If an object is provided, the keys are the values of the markers, and the values are the labels. */
	markers?: SliderMarkerType;
	/** The current value of the slider. */
	value: SliderValue;
	/** Function to run when the value changes. */
	onChange: (value: SliderValue) => void;
	/** Function to run when the value change ends. */
	onChangeEnd?: (value: SliderValue) => void;
	/** If `true`, the slider is disabled. */
	disabled?: boolean;
	/** If `true`, the slider will display an input field for the value. For multi-thumb sliders, the input field will be displayed for the focused thumb. Defaults to `false`. */
	inputField?: boolean;
	/** If `true`, the slider will be displayed vertically. Defaults to `false`. */
	vertical?: boolean;
	/** Element to display before the slider. */
	before?: ReactNode;
	/** Element to display after the slider. */
	after?: ReactNode;
	/** ARIA labels for the thumbs. */
	thumbLabels?: string[];
	/** If provided, the function will be called with the current value of the thumb, and the return value will be displayed within the thumb. `(currentIndex: number) => JSX.Element`. */
	thumbContent?: (currentIndex: number) => ReactNode;
	/** If provided, the function will format the tooltip content. `(value) => JSX.Element`. */
	tooltipContent?: (value: number) => ReactNode;
	/** Additional classes to pass to the label. */
	labelClassName?: string;
	/** Additional style for the track. */
	trackStyle?: CSSProperties;
	trackContainerStyle?: CSSProperties;
	/** If provided, this value is used to generate markers instead of the step value. Useful when using small steps with a larger range. */
	markerStep?: number;
	/** @deprecated Sliders now use a single surface style. */
	flat?: boolean;
	/** If `true`, parts of the track will get additional background size and position settings to make the gradient more seamless. Supported only in horizontal mode. BETA! */
	trackBgGradientSupport?: boolean;
	/** If `true`, the active area highlight will not be shown. */
	noActiveHighlight?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const isNumberValue = <T,>(value: T): value is T & number => Object.prototype.toString.call(value) === '[object Number]';
const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

const isMarkerMap = (markers: SliderMarkerType): markers is Record<string, ReactNode> => markers !== true && markers !== 'dots' && markers !== 'lines';

/**
 * A single/multi-thumb slider component.
 *
 * @component
 * @param {SliderProps} props - Component props.
 *
 * @returns {JSX.Element} The Slider component.
 *
 * @example
 * <Slider
 * 	label='My slider'
 * 	value={sliderValue}
 * 	onChange={setSliderValue}
 * />
 */
export const Slider = (props: Prettify<SliderProps>) => {
	const {
		icon,
		label,
		subtitle,
		help,
		actions,
		min = 0,
		max = 100,
		step = 1,
		startPoint: rawStartPoint,
		markers,
		value,
		onChange,
		onChangeEnd,
		disabled,
		inputField = false,
		vertical = false,
		before,
		after,
		thumbLabels,
		thumbContent,
		tooltipContent = (currentValue) => currentValue,
		labelClassName,
		trackStyle,
		trackContainerStyle,
		trackBgGradientSupport,
		noActiveHighlight,
		markerStep = step,
		flat: _flat,
		hidden,
		...other
	} = props;

	const [hoveredThumbs, setHoveredThumbs] = useState<number[]>([]);

	if (hidden) {
		return null;
	}

	let generatedMarkers: Record<string, ReactNode> = {};

	if (markers && isMarkerMap(markers) && Object.keys(markers).length > 0) {
		generatedMarkers = markers;
	}

	if (markers === true || markers === 'dots' || markers === 'lines') {
		generatedMarkers = generateMarkers(min, max, markerStep);
	}

	const markerEntries: Array<[string, ReactNode]> = Object.entries(generatedMarkers);

	markerEntries.sort((firstEntry, secondEntry) => parseFloat(firstEntry[0]) - parseFloat(secondEntry[0]));

	const isRange = Array.isArray(value);
	const singleValue = isNumberValue(value) ? value : (value[0] ?? min);

	return (
		<ReactAriaSlider
			value={value}
			onChange={onChange}
			minValue={min}
			maxValue={max}
			step={step}
			isDisabled={disabled}
			orientation={vertical ? 'vertical' : 'horizontal'}
			className={clsx('es:w-full', markerEntries.some((entry) => Boolean(entry[1])) && 'es:pb-14')}
			onChangeEnd={onChangeEnd}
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

						{!inputField || (inputField && isRange) ? (
							<ReactAriaSliderOutput className='es:text-xs es:text-gray-1000 es:tabular-nums'>
								{({ state }) => state.values.map((_, index) => state.getThumbValueLabel(index)).join(' – ')}
							</ReactAriaSliderOutput>
						) : null}

						{inputField && !isRange ? (
							<NumberPicker
								aria-label={isStringValue(label) ? label : __('Slider value', 'eightshift-ui-components')}
								value={singleValue}
								onChange={(nextValue) => onChange(nextValue)}
								min={min}
								max={max}
								step={step}
								size='small'
							/>
						) : null}
					</>
				}
				labelAs={Label}
				className={labelClassName}
			>
				<div className={clsx('es:flex es:items-center es:gap-10 es:space-y-0!', vertical && 'es:flex-col')}>
					{before ? <HStack>{before}</HStack> : null}

					<ReactAriaSliderTrack className={clsx('es:relative es:isolate', vertical && 'es:mx-auto es:h-192 es:w-32', !vertical && 'es:h-32 es:min-w-0 es:grow')}>
						{({ state }) => {
							const stateValues = state.values.filter(isNumberValue);
							const percent = (value: number) => Math.max(0, Math.min(100, ((value - min) / (max - min || 1)) * 100));
							const first = state.getThumbPercent(0) * 100;
							const last = isRange ? state.getThumbPercent(stateValues.length - 1) * 100 : percent(rawStartPoint ?? min);
							const low = Math.min(first, last);
							const high = Math.max(first, last);
							const rail = clsx(
								'es:pointer-events-none es:absolute',
								vertical && 'es:inset-y-0 es:left-1/2 es:w-8 es:-translate-x-1/2',
								!vertical && 'es:inset-x-0 es:top-1/2 es:h-8 es:-translate-y-1/2',
							);
							const fillStyle: CSSProperties = { insetInlineStart: `${low}%`, insetInlineEnd: `${100 - high}%` };
							if (vertical) {
								fillStyle.insetInlineStart = undefined;
								fillStyle.insetInlineEnd = undefined;
								fillStyle.top = `${100 - high}%`;
								fillStyle.bottom = `${low}%`;
							} else if (trackBgGradientSupport) {
								fillStyle.backgroundSize = `${10000 / (high - low)}% 100%`;
								fillStyle.backgroundPositionX = `${(100 * low) / (100 - high + low || 1)}%`;
							}

							return (
								<div
									className='es:absolute es:inset-0'
									style={trackContainerStyle}
								>
									<div
										className={clsx(rail, sliderTrackSurface(false, Boolean(disabled)))}
										style={trackStyle}
									/>
									{!noActiveHighlight && high > low && (
										<div
											className={clsx(rail, sliderTrackSurface(true, Boolean(disabled)))}
											style={{ ...fillStyle, ...trackStyle }}
										/>
									)}
									{markers &&
										markerEntries.map(([rawValue, labelData]) => {
											const marker = Number(rawValue);
											if (!Number.isFinite(marker) || marker < min || marker > max) return null;
											const isEndpoint = marker === min || marker === max;
											if (isEndpoint && markers === 'dots') return null;
											const position = percent(marker);
											const tickColor =
												!disabled && !noActiveHighlight && position > low && position < high
													? 'es:bg-on-accent'
													: 'es:bg-[light-dark(var(--es-uic-gray-600),var(--es-uic-gray-300))]';
											let markerStyle: CSSProperties = { insetInlineStart: `${position}%` };
											if (vertical) markerStyle = { bottom: `${position}%` };
											return (
												<div
													key={rawValue}
													className={clsx(
														'es:pointer-events-none es:absolute es:z-10 es:size-3',
														vertical && 'es:left-1/2 es:-translate-x-1/2 es:translate-y-1/2',
														!vertical && 'es:top-1/2 es:-translate-1/2 es:rtl:translate-x-1/2',
													)}
													style={markerStyle}
												>
													{!isEndpoint && (
														<div
															className={clsx(
																'es:absolute es:top-1/2 es:left-1/2 es:-translate-1/2 es:forced-colors:bg-[CanvasText]',
																tickColor,
																vertical && 'es:h-px es:w-6',
																!vertical && 'es:h-6 es:w-px',
																disabled && 'es:opacity-50',
															)}
														/>
													)}
													{markers !== 'dots' && (
														<span
															className={clsx(
																'es:absolute es:text-10 es:whitespace-nowrap es:text-gray-900',
																vertical && 'es:left-16',
																vertical && position === 0 && 'es:bottom-1/2',
																vertical && position === 100 && 'es:top-1/2',
																vertical && position > 0 && position < 100 && 'es:top-1/2 es:-translate-y-1/2',
																!vertical && 'es:top-12',
																!vertical && position === 0 && 'es:inset-s-1/2',
																!vertical && position === 100 && 'es:inset-e-1/2',
																!vertical && position > 0 && position < 100 && 'es:left-1/2 es:-translate-x-1/2',
															)}
														>
															{labelData}
														</span>
													)}
												</div>
											);
										})}

									{stateValues.map((thumbValue, index) => (
										<ReactAriaSliderThumb
											key={index}
											index={index}
											onHoverStart={() => setHoveredThumbs((previous) => [...previous, index])}
											onHoverEnd={() => setHoveredThumbs((previous) => previous.filter((entry) => entry !== index))}
											aria-label={thumbLabels?.[index]}
											className={clsx(sliderThumbSurface(Boolean(disabled)), vertical && 'es:left-1/2', !vertical && 'es:top-1/2')}
										>
											{thumbContent ? thumbContent(index) : null}

											<AnimatePresence>
												{state.focusedThumb === index || hoveredThumbs.includes(index) ? (
													<motion.div
														className={clsx(
															'es:absolute es:h-24 es:w-fit es:min-w-20 es:text-nowrap',
															!vertical && 'es:bottom-full es:left-1/2 es:mb-4 es:-translate-x-1/2',
															vertical && 'es:top-1/2 es:left-full es:ml-4 es:-translate-y-1/2',
															'es:bg-gray-100/80 es:text-gray-1100',
															'es:backdrop-blur-xs',
															'es:text-12 es:leading-none',
															'es:rounded-8 es:px-8 es:py-4',
															'es:text-center',
															'es:line-clamp-1',
															'es:flex es:items-center es:justify-center es:gap-4',
															'es:shadow-sm',
															'es:icon:size-8 es:icon:stroke-3',
														)}
														initial={{ y: 2, opacity: 0, scale: 0.85 }}
														animate={{ y: 0, opacity: 1, scale: 1 }}
														exit={{ y: 6, opacity: 0, scale: 0.85 }}
													>
														{tooltipContent(thumbValue)}
													</motion.div>
												) : null}
											</AnimatePresence>
										</ReactAriaSliderThumb>
									))}
								</div>
							);
						}}
					</ReactAriaSliderTrack>

					{after ? <HStack>{after}</HStack> : null}
				</div>
			</BaseControl>
		</ReactAriaSlider>
	);
};
