import { __, sprintf } from '@wordpress/i18n';
import { parseConicGradient, parseLinearGradient, parseRadialGradient } from 'css-gradient-parser';
import { clsx } from 'clsx';
import { useMemo, useState, type JSX } from 'react';
import { useLocale } from 'react-aria';
import { Slider, SliderThumb, SliderTrack } from 'react-aria-components';

import { ControlGroup } from '../base-control/control-group';
import { Button } from '../button/button';
import { List } from '../list/list';
import { RepeaterItem } from '../repeater/repeater-item';
import { Point, type PointValue } from '../option-picker/point';
import { Menu, MenuItem } from '../menu/menu';
import { NumberPicker } from '../number-picker/number-picker';
import { Buttons as PickerButtons } from '../option-picker/buttons';
import { Popover } from '../popover/popover';
import { fieldFocus } from '../input-field/styles';
import { Toggle } from '../toggle/toggle';
// oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Established public icon name.
import { add, angle, centerPoint, genericShapesAlt, gradientRepeat, gradientStop, multiple, sliders } from '../../icons/internal';
import { ColorSwatch } from './color-swatch';
import { SolidColorPicker } from './solid-color-picker';
import type { Prettify } from '../../utilities/types';

type GradientType = 'linear' | 'radial' | 'conic';
type GradientStop = {
	color: string;
	offset?: {
		value?: string | number;
		unit?: string;
	};
};
type LinearOrientation =
	| {
			type: 'angular';
			value: {
				value: string | number;
				unit: string;
			};
	  }
	| {
			type: 'directional';
			value: string;
	  };
type PositionAxis = {
	type: 'keyword' | 'length';
	value: string;
};
type RadialPosition = {
	x?: PositionAxis;
	y?: PositionAxis;
};
type GradientData = {
	repeating?: boolean;
	stops: GradientStop[];
	orientation?: LinearOrientation;
	'shape'?: 'circle' | 'ellipse';
	position?: string | RadialPosition;
	angle?: string;
	size?: Array<{
		type: 'keyword' | 'length';
		value: string;
	}>;
};
type GradientEditorProps = {
	/** The gradient definition. */
	value?: string | null;
	/** Function to run when the gradient changes. */
	onChange: (value: string) => void;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const defaultGradientData: GradientData = {
	repeating: false,
	orientation: {
		type: 'angular',
		value: {
			value: '90',
			unit: 'deg',
		},
	},
	stops: [
		{
			color: '#000000',
			offset: {
				value: '0',
				unit: '%',
			},
		},
		{
			color: '#ffffff',
			offset: {
				value: '100',
				unit: '%',
			},
		},
	],
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';
const isObjectValue = <T,>(value: T): value is T & object => value !== null && Object.prototype.toString.call(value) === '[object Object]';
const isGradientType = <T,>(value: T): value is T & GradientType => value === 'linear' || value === 'radial' || value === 'conic';
const isGradientForm = <T,>(value: T): value is T & NonNullable<GradientData['shape']> => value === 'circle' || value === 'ellipse';

const getGradientResult = (input: GradientData | string | null | undefined, type: GradientType | null | undefined) => {
	if (!input || !type || isStringValue(input) || !input.stops) {
		return '';
	}

	let output = '';

	if (input.repeating) {
		output += 'repeating-';
	}

	output += `${type}-gradient(`;

	if (type === 'linear') {
		const { orientation } = input;

		if (orientation?.type === 'angular') {
			output += `${orientation.value.value}${orientation.value.unit}, `;
		} else if (orientation?.type === 'directional') {
			output += `to ${orientation.value}, `;
		}
	}

	if (type === 'radial') {
		const radialPosition = isObjectValue(input.position) ? input.position : undefined;

		output += `${input['shape'] ?? 'circle'} at ${radialPosition?.x?.value ?? 'center'} ${radialPosition?.y?.value ?? 'center'}, `;
	}

	if (type === 'conic') {
		const conicPosition = isStringValue(input.position) ? input.position : 'center';

		output += `from ${input.angle ?? '0deg'} at ${conicPosition}, `;
	}

	output += input.stops.map((stop) => `${stop.color} ${stop.offset?.value ?? ''}${stop.offset?.unit ?? ''}`.trim()).join(', ');

	output += ')';

	return output;
};

const gradientTypes: Array<{ label: string; value: GradientType; icon: JSX.Element }> = [
	{
		label: __('Linear'),
		value: 'linear',
		icon: <div className='es:size-16 es:rounded-full es:bg-linear-to-br es:from-current' />,
	},
	{
		label: __('Radial'),
		value: 'radial',
		icon: <div className='es:size-16 es:rounded-full es:bg-radial es:from-current/75 es:to-current/10' />,
	},
	{
		label: __('Conic'),
		value: 'conic',
		icon: <div className='es:size-16 es:rounded-full es:bg-conic es:from-current' />,
	},
] as const;

const linearDirections = [
	{ label: __('Right'), value: 'right', iconClass: 'es:bg-linear-to-r', valueDegrees: 90 },
	{ label: __('Left'), value: 'left', iconClass: 'es:bg-linear-to-l', valueDegrees: 180 },
	{ label: __('Top'), value: 'top', iconClass: 'es:bg-linear-to-t', valueDegrees: 270 },
	{ label: __('Bottom'), value: 'bottom', iconClass: 'es:bg-linear-to-b', valueDegrees: 90 },
	{ label: __('Top-right'), value: 'top right', iconClass: 'es:bg-linear-to-tr', valueDegrees: 45 },
	{ label: __('Top-left'), value: 'top left', iconClass: 'es:bg-linear-to-tl', valueDegrees: 315 },
	{ label: __('Bottom-right'), value: 'bottom right', iconClass: 'es:bg-linear-to-br', valueDegrees: 135 },
	{ label: __('Bottom-left'), value: 'bottom left', iconClass: 'es:bg-linear-to-bl', valueDegrees: 225 },
] as const;

const getGradientType = (value?: string | null): GradientType => {
	if (value?.startsWith('radial-gradient') || value?.startsWith('repeating-radial-gradient')) {
		return 'radial';
	}

	if (value?.startsWith('conic-gradient') || value?.startsWith('repeating-conic-gradient')) {
		return 'conic';
	}

	return 'linear';
};

const stringifyGradientAxisValue = (value: string | { unit: string; value: string }) => (isStringValue(value) ? value : `${value.value}${value.unit}`);

const parseGradientData = (value: string | null | undefined, type: GradientType): GradientData => {
	try {
		if (type === 'radial') {
			const radialGradient = parseRadialGradient(value ?? '');

			return {
				...radialGradient,
				size: radialGradient.size.map((item) => ({
					...item,
					value: stringifyGradientAxisValue(item.value),
				})),
				position: {
					x: {
						...radialGradient.position.x,
						value: stringifyGradientAxisValue(radialGradient.position.x.value),
					},
					y: {
						...radialGradient.position.y,
						value: stringifyGradientAxisValue(radialGradient.position.y.value),
					},
				},
			};
		}

		if (type === 'conic') {
			return parseConicGradient(value ?? '');
		}

		return parseLinearGradient(value ?? '');
	} catch {
		return defaultGradientData;
	}
};

const axisPercent = (value: string, start: string, end: string) => {
	if (value === start || value === '0' || value === '0px') return 0;
	if (value === end) return 100;
	if (value.endsWith('%')) {
		const percent = Number(value.slice(0, -1));
		if (Number.isFinite(percent)) return percent;
	}
	return 50;
};

const toCenterPoint = (position: string): PointValue => {
	const [first = 'center', second = 'center'] = position.trim().toLowerCase().split(/\s+/);
	// CSS permits keyword positions in either axis order.
	const verticalFirst = first === 'top' || first === 'bottom' || second === 'left' || second === 'right';
	const [x, y] = verticalFirst ? [second, first] : [first, second];
	return { x: axisPercent(x, 'left', 'right'), y: axisPercent(y, 'top', 'bottom') };
};

/**
 * A simple gradient editor.
 * Allows editing linear, radial, and conic gradients.
 *
 * @component
 * @param {GradientEditorProps} props - Component props.
 *
 * @returns {JSX.Element} The GradientEditor component.
 *
 * @example
 * <GradientEditor
 * 	value='linear-gradient(90deg, #000000 0%, #ffffff 100%)'
 * 	onChange={setGradient}
 * />
 */
export const GradientEditor = (props: Prettify<GradientEditorProps>) => {
	const { value, onChange, hidden } = props;
	const gradientType = useMemo(() => getGradientType(value), [value]);
	const gradientData = useMemo(() => parseGradientData(value, gradientType), [gradientType, value]);
	const outputGradient = useMemo(() => getGradientResult(gradientData, gradientType), [gradientData, gradientType]);
	const [squarePreview, setSquarePreview] = useState(false);
	const { direction } = useLocale();

	if (hidden) {
		return null;
	}

	const setGradientData = (data: GradientData) => {
		onChange(getGradientResult(data, gradientType));
	};

	const stops = gradientData.stops ?? defaultGradientData.stops;
	const stopPositions = stops.map(({ offset }, index) => {
		const position = Number(offset?.value);
		return Number.isFinite(position) ? Math.max(0, Math.min(100, position)) : (index * 100) / Math.max(1, stops.length - 1);
	});
	const stopColors = stops.map(({ color }, index) => `${color} ${stopPositions[index]}%`).join(', ');
	const checkerboard = 'repeating-conic-gradient(#ccc 0% 25%, white 0% 50%) 0 0 / 12px 12px';
	const stopBackground = `linear-gradient(to ${direction === 'rtl' ? 'left' : 'right'}, ${stopColors}), ${checkerboard}`;
	const previewBackground = outputGradient ? `${outputGradient}, ${checkerboard}` : checkerboard;
	const previewLabel = __('Preview gradient', 'eightshift-ui-components');
	const radialPosition = isObjectValue(gradientData.position) ? gradientData.position : undefined;
	const conicPosition = isStringValue(gradientData.position) ? gradientData.position : 'center center';
	const centerPointLabel = __('Center point', 'eightshift-ui-components');

	return (
		<div className='es:w-full es:space-y-10'>
			<ControlGroup.Item variant='invisible'>
				<ControlGroup>
					<List.Editable<GradientStop>
						label={__('Gradient stops', 'eightshift-ui-components')}
						icon={gradientStop}
						actions={
							<Popover.WithTrigger
								aria-label={previewLabel}
								triggerButtonIcon={
									<span
										className='es:block es:size-20 es:rounded-4 es:inset-ring es:inset-ring-black/20'
										style={{ background: previewBackground }}
									/>
								}
								triggerButtonProps={{ type: 'secondary', 'aria-label': previewLabel, tooltip: previewLabel }}
								showArrow
							>
								<div className='es:w-240 es:max-w-[calc(100vw-64px)]'>
									<button
										type='button'
										className={clsx(
											'es:mx-auto es:block es:h-160 es:max-w-full es:rounded-8 es:border es:border-gray-400 es:duration-300 es:ease-spring-snappy es:motion-safe:transition-[width]',
											fieldFocus,
											squarePreview ? 'es:w-160' : 'es:w-full',
										)}
										style={{ background: previewBackground }}
										onClick={() => setSquarePreview((previousValue) => !previousValue)}
										aria-label={__('Toggle preview size', 'eightshift-ui-components')}
										aria-pressed={squarePreview}
									/>
								</div>
							</Popover.WithTrigger>
						}
						items={stops}
						minItems={2}
						noExpandAllButton
						noDuplicateButton
						addDefaultItem={{ color: '#000000FF' }}
						addButton={({ addItem, disabled }) => (
							<Button
								type='primary'
								icon={add}
								aria-label={__('Add stop', 'eightshift-ui-components')}
								disabled={disabled}
								onPress={() => addItem()}
							/>
						)}
						onChange={(items) => {
							// Reordering moves colors between positions; adding, removing and editing keep their own offsets.
							const reordered = items.length === stops.length && items.every((stop) => stops.includes(stop));
							setGradientData({
								...gradientData,
								stops: reordered ? items.map(({ color }, index) => ({ ...stops[index], color })) : items,
							});
						}}
					>
						{({ color, updateData, itemIndex }) => (
							<RepeaterItem
								label={sprintf(__('Stop %s', 'eightshift-ui-components'), String(itemIndex + 1))}
								subtitle={color}
								icon={<ColorSwatch color={color} />}
								flat
								headerClassName='es:bg-transparent es:bg-none es:inset-ring-0 es:inset-shadow-none'
							>
								<SolidColorPicker
									value={color}
									onChange={(nextColor) => updateData({ color: nextColor ?? color })}
									allowTransparency
									outputFormat='rgba'
								/>
							</RepeaterItem>
						)}
					</List.Editable>

					<Slider<number[]>
						aria-label={__('Stop positions', 'eightshift-ui-components')}
						className='es:px-12 es:pt-4 es:pb-24'
						minValue={0}
						maxValue={100}
						step={1}
						formatOptions={{ style: 'unit', unit: 'percent' }}
						value={stopPositions}
						onChange={(nextValue) => {
							setGradientData({
								...gradientData,
								stops: stops.map((stop, index) => ({
									...stop,
									offset: { value: nextValue[index], unit: '%' },
								})),
							});
						}}
					>
						<SliderTrack className='es:relative es:isolate es:h-32'>
							<div
								aria-hidden='true'
								className='es:pointer-events-none es:absolute es:inset-0 es:rounded-8 es:inset-ring es:inset-ring-black/20 es:forced-colors:outline es:forced-colors:outline-[CanvasText]'
								style={{ background: stopBackground }}
							/>
							{stops.map(({ color }, index) => (
								<SliderThumb
									key={index}
									index={index}
									aria-label={sprintf(__('Stop %s', 'eightshift-ui-components'), String(index + 1))}
									className={clsx(
										'es:group es:top-full es:z-10 es:grid es:h-22 es:min-w-24 es:cursor-grab es:place-items-center es:rounded-6 es:bg-canvas es:px-4 es:text-12 es:font-medium es:text-gray-1400 es:tabular-nums es:shadow-xs es:inset-ring es:inset-ring-gray-400 es:focus-visible:z-20 es:forced-colors:border es:dragging:z-20 es:dragging:cursor-grabbing',
										fieldFocus,
									)}
								>
									<span
										aria-hidden='true'
										className='es:absolute es:inset-x-2 es:top-2 es:h-3 es:rounded-full'
										style={{ background: `linear-gradient(${color}, ${color}), ${checkerboard}` }}
									/>
									<span
										aria-hidden='true'
										className='es:pt-3'
									>
										{index + 1}
									</span>
									<span
										aria-hidden='true'
										className='es:pointer-events-none es:absolute es:bottom-full es:mb-4 es:hidden es:rounded-6 es:bg-canvas es:px-6 es:py-2 es:shadow-sm es:group-hover:block es:group-focus-visible:block es:group-dragging:block'
									>
										{Math.round(stopPositions[index] ?? 0)}%
									</span>
								</SliderThumb>
							))}
						</SliderTrack>
					</Slider>
				</ControlGroup>
			</ControlGroup.Item>

			<ControlGroup.Item variant='invisible'>
				<ControlGroup dividers>
					<ControlGroup.Item variant='invisible'>
						<PickerButtons
							label={__('Type', 'eightshift-ui-components')}
							icon={multiple}
							value={gradientType}
							onChange={(nextType) => {
								if (isGradientType(nextType)) {
									onChange(getGradientResult({ stops }, nextType));
								}
							}}
							options={gradientTypes}
							inline
						/>
					</ControlGroup.Item>

					<ControlGroup.Item
						variant='invisible'
						hidden={gradientType !== 'linear'}
					>
						<NumberPicker
							inline
							icon={angle}
							label={__('Angle', 'eightshift-ui-components')}
							min={0}
							max={360}
							step={1}
							value={gradientData.orientation?.type === 'angular' ? Number(gradientData.orientation.value.value) : undefined}
							onChange={(nextAngle) => {
								setGradientData({
									...gradientData,
									orientation: { type: 'angular', value: { value: nextAngle, unit: 'deg' } },
								});
							}}
							suffix='°'
							size='medium'
							className='es:grow'
							placeholder={String(
								linearDirections.find(({ value }) => value === (gradientData.orientation?.type === 'directional' ? gradientData.orientation.value : undefined))?.valueDegrees ?? '',
							)}
						>
							<Menu
								triggerIcon={sliders}
								triggerProps={{
									tooltip: __('Presets', 'eightshift-ui-components'),
									slot: null,
								}}
								keepOpen
							>
								{linearDirections.map(({ label, value, iconClass }) => (
									<MenuItem
										key={value}
										icon={<div className={clsx('es:size-20 es:rounded-4 es:from-gray-1100 es:to-gray-300', iconClass)} />}
										onClick={() => {
											setGradientData({
												...gradientData,
												orientation: { type: 'directional', value },
											});
										}}
									>
										{label}
									</MenuItem>
								))}
							</Menu>
						</NumberPicker>
					</ControlGroup.Item>

					<ControlGroup.Item
						variant='invisible'
						hidden={gradientType !== 'radial'}
					>
						<PickerButtons
							label={__('Shape', 'eightshift-ui-components')}
							icon={
								/* oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Established public icon name. */
								genericShapesAlt
							}
							inline
							options={[
								{ label: __('Circle', 'eightshift-ui-components'), value: 'circle' },
								{ label: __('Ellipse', 'eightshift-ui-components'), value: 'ellipse' },
							]}
							value={gradientData['shape']}
							onChange={(nextValue) => {
								if (isGradientForm(nextValue)) {
									setGradientData({
										...gradientData,
										'shape': nextValue,
									});
								}
							}}
						/>
					</ControlGroup.Item>

					<ControlGroup.Item
						variant='invisible'
						hidden={gradientType !== 'radial'}
					>
						<Point
							icon={centerPoint}
							label={centerPointLabel}
							aria-label={centerPointLabel}
							value={toCenterPoint(`${radialPosition?.x?.value ?? 'center'} ${radialPosition?.y?.value ?? 'center'}`)}
							onChange={({ x, y }) => {
								setGradientData({
									...gradientData,
									position: {
										x: { type: 'length', value: `${x}%` },
										y: { type: 'length', value: `${y}%` },
									},
								});
							}}
						/>
					</ControlGroup.Item>

					<ControlGroup.Item
						variant='invisible'
						hidden={gradientType !== 'conic'}
					>
						<NumberPicker
							inline
							icon={angle}
							label={__('Angle', 'eightshift-ui-components')}
							min={0}
							max={360}
							step={1}
							value={parseInt(gradientData.angle?.replace('deg', '') ?? '0', 10)}
							onChange={(nextValue) => {
								setGradientData({
									...gradientData,
									angle: `${nextValue}deg`,
								});
							}}
							size='medium'
							suffix='°'
						/>
					</ControlGroup.Item>

					<ControlGroup.Item
						variant='invisible'
						hidden={gradientType !== 'conic'}
					>
						<Point
							icon={centerPoint}
							label={centerPointLabel}
							aria-label={centerPointLabel}
							value={toCenterPoint(conicPosition)}
							onChange={({ x, y }) => {
								setGradientData({
									...gradientData,
									position: `${x}% ${y}%`,
								});
							}}
						/>
					</ControlGroup.Item>

					<ControlGroup.Item variant='invisible'>
						<Toggle
							checked={Boolean(gradientData.repeating)}
							onChange={(nextValue) => {
								setGradientData({
									...gradientData,
									repeating: nextValue,
								});
							}}
							label={__('Repeating', 'eightshift-ui-components')}
							icon={gradientRepeat}
						/>
					</ControlGroup.Item>
				</ControlGroup>
			</ControlGroup.Item>
		</div>
	);
};
