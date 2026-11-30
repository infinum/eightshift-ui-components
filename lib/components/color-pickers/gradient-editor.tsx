import { __, sprintf } from '@wordpress/i18n';
import { parseConicGradient, parseLinearGradient, parseRadialGradient } from 'css-gradient-parser';
import { clsx } from 'clsx';
import { srgb } from '@thi.ng/color';
import { useMemo, useState, type JSX, type ReactNode } from 'react';

import { ControlGroup } from '../base-control/control-group';
import { BaseControl } from '../base-control/base-control';
import { Button, ButtonGroup } from '../button/button';
import { DraggableList } from '../draggable-list/draggable-list';
import { DraggableListItem } from '../draggable-list/draggable-list-item';
import { MatrixAlign } from '../matrix-align/matrix-align';
import { Menu, MenuItem } from '../menu/menu';
import { NumberPicker } from '../number-picker/number-picker';
import { Buttons as PickerButtons } from '../option-picker/buttons';
import { Popover } from '../popover/popover';
import { Slider } from '../slider/slider';
import { Toggle } from '../toggle/toggle';
// oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Established public icon name.
import { add, angle, centerPoint, genericShapesAlt, gradientRepeat, gradientStop, sliders, trash } from '../../icons/internal';
import { isColorDark } from '../../utilities';
import { ColorSwatch } from './color-swatch';
import { SolidColorPicker } from './solid-color-picker';
import type { Prettify } from '../../utilities/types';

type GradientType = 'linear' | 'radial' | 'conic';
type MatrixAlignValue = 'top left' | 'top center' | 'top right' | 'center left' | 'center center' | 'center right' | 'bottom left' | 'bottom center' | 'bottom right';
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

// SAFETY: This adapter binds DraggableList's generic item contract to GradientStop for this editor.
const TypedDraggableList = DraggableList as (props: {
	children: (item: GradientStop & { updateData: (newValue: Partial<GradientStop>) => void; itemIndex: number; deleteItem: () => void }) => ReactNode;
	items?: GradientStop[] | null;
	onChange: (items: GradientStop[]) => void;
	className?: string;
	itemContainerClassName?: string;
	itemClassName?: string;
	hidden?: boolean;
}) => ReactNode;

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

const toMatrixAlignValue = (x = 'center', y = 'center'): MatrixAlignValue => {
	const value = `${y} ${x}`;

	if (
		value === 'top left' ||
		value === 'top center' ||
		value === 'top right' ||
		value === 'center left' ||
		value === 'center center' ||
		value === 'center right' ||
		value === 'bottom left' ||
		value === 'bottom center' ||
		value === 'bottom right'
	) {
		return value;
	}

	return 'center center';
};

const parseMatrixAlignValue = (value: string) => {
	const [y = 'center', x = 'center'] = value.split(' ');

	return { x, y };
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

	if (hidden) {
		return null;
	}

	const setGradientData = (data: GradientData) => {
		onChange(getGradientResult(data, gradientType));
	};

	const stops = gradientData.stops ?? defaultGradientData.stops;
	const radialPosition = isObjectValue(gradientData.position) ? gradientData.position : undefined;
	const conicPosition = isStringValue(gradientData.position) ? gradientData.position : 'center center';

	return (
		<div className='es:w-full es:space-y-10'>
			<ControlGroup>
				<ControlGroup.Item>
					<button
						className={clsx(
							'es:mx-auto es:block es:h-160 es:rounded-8 es:border es:border-gray-400 es:shadow-sm es:transition-[width] es:duration-300 es:ease-spring-snappy',
							'es:mb-8',
							squarePreview ? 'es:w-160' : 'es:w-full',
						)}
						style={{ backgroundImage: outputGradient }}
						onClick={() => setSquarePreview((previousValue) => !previousValue)}
						aria-label={__('Toggle preview size', 'eightshift-ui-components')}
					/>

					<div className='es:mb-20'>
						<Slider
							aria-label={__('Stop positions', 'eightshift-ui-components')}
							min={0}
							max={100}
							step={1}
							value={stops.map(({ offset }, index) => {
								if (!offset) {
									return stops.length > 1 ? (index * 100) / (stops.length - 1) : 0;
								}

								return parseInt(String(offset.value), 10);
							})}
							onChange={(nextValue) => {
								if (!Array.isArray(nextValue)) {
									return;
								}

								setGradientData({
									...gradientData,
									stops: stops.map((stop, index) => ({
										...stop,
										offset: { value: nextValue[index], unit: '%' },
									})),
								});
							}}
							thumbContent={(index) => {
								const colorData = srgb(stops[index]?.color ?? '#000000');

								let foregroundColor = 'black';

								if (colorData.alpha >= 0.5 && isColorDark(colorData.r, colorData.g, colorData.b)) {
									foregroundColor = 'white';
								}

								return (
									<div
										className='es:pointer-events-none es:absolute es:-bottom-18 es:left-1/2 es:flex es:w-12 es:-translate-x-1/2 es:items-center es:justify-center es:rounded-4 es:py-px es:text-center es:font-mono es:text-12 es:leading-none es:font-semibold es:tabular-nums es:ring es:ring-color-1000'
										style={{
											backgroundColor: stops[index]?.color,
											color: foregroundColor,
										}}
									>
										{index + 1}
									</div>
								);
							}}
							noActiveHighlight
							tooltipContent={(currentValue) => `${Math.round(currentValue)}%`}
						/>
					</div>
				</ControlGroup.Item>
			</ControlGroup>

			<ControlGroup>
				<ControlGroup.Item>
					<PickerButtons
						label={__('Type', 'eightshift-ui-components')}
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

				<ControlGroup.Item hidden={gradientType !== 'linear'}>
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

				<ControlGroup.Item hidden={gradientType !== 'radial'}>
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

				<ControlGroup.Item hidden={gradientType !== 'radial'}>
					<MatrixAlign
						icon={centerPoint}
						label={__('Center point', 'eightshift-ui-components')}
						value={toMatrixAlignValue(radialPosition?.x?.value, radialPosition?.y?.value)}
						onChange={(nextPosition) => {
							const { x, y } = parseMatrixAlignValue(nextPosition);

							setGradientData({
								...gradientData,
								position: {
									x: { type: 'keyword', value: x },
									y: { type: 'keyword', value: y },
								},
							});
						}}
					/>
				</ControlGroup.Item>

				<ControlGroup.Item hidden={gradientType !== 'conic'}>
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

				<ControlGroup.Item hidden={gradientType !== 'conic'}>
					<MatrixAlign
						icon={centerPoint}
						label={__('Center point', 'eightshift-ui-components')}
						value={(() => {
							const [x = 'center', y = 'center'] = conicPosition.split(' ');

							return toMatrixAlignValue(x, y);
						})()}
						onChange={(nextValue) => {
							const { x, y } = parseMatrixAlignValue(nextValue);

							setGradientData({
								...gradientData,
								position: `${x} ${y}`,
							});
						}}
					/>
				</ControlGroup.Item>

				<ControlGroup.Item>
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

			<BaseControl
				icon={gradientStop}
				label={__('Gradient stops', 'eightshift-ui-components')}
				inline
			>
				<Button
					icon={add}
					onPress={() => {
						setGradientData({
							...gradientData,
							stops: [...stops, { color: '#000000FF' }],
						});
					}}
					type='ghost'
					aria-label={__('Add stop', 'eightshift-ui-components')}
				/>
			</BaseControl>

			<ControlGroup>
				<TypedDraggableList
					items={stops}
					onChange={(items) => {
						setGradientData({
							...gradientData,
							stops: items.map(({ color }, index) => ({
								...stops[index],
								color,
							})),
						});
					}}
					className='es:contents'
				>
					{(item) => {
						const { color, updateData, itemIndex } = item;

						return (
							<DraggableListItem
								label={sprintf(__('Stop %s', 'eightshift-ui-components'), String(itemIndex + 1))}
								subtitle={color}
								icon={
									<Popover.WithTrigger
										triggerButtonIcon={
											<ColorSwatch
												className='es:size-22 es:rounded-full es:border es:border-white es:ring-1 es:ring-black'
												color={color}
											/>
										}
										triggerButtonProps={{ type: 'ghost', className: 'es:p-0!' }}
										className='es:p-10'
									>
										<SolidColorPicker
											value={color}
											onChange={(nextColor) => {
												updateData({ color: nextColor ?? color });
											}}
											allowTransparency
											outputFormat='rgba'
										/>
									</Popover.WithTrigger>
								}
							>
								<ButtonGroup>
									<Button
										onPress={() => {
											setGradientData({
												...gradientData,
												stops: stops.filter((_, index) => index !== itemIndex),
											});
										}}
										icon={trash}
										aria-label={__('Delete stop', 'eightshift-ui-components')}
										disabled={stops.length <= 2}
										type='ghost'
										className='es-uic-theme-red'
									/>
								</ButtonGroup>
							</DraggableListItem>
						);
					}}
				</TypedDraggableList>
			</ControlGroup>
		</div>
	);
};
