import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { useState } from 'react';
import { ColorArea, ColorField, ColorSlider, ColorThumb, Group, Input, Label, SliderTrack, parseColor } from 'react-aria-components';
import type { Color, ColorFormat } from 'react-aria-components';

import { dropdownCaret } from '../../icons/internal';
import { BaseControl } from '../base-control/base-control';
import { ControlGroup } from '../base-control/control-group';
import { ButtonGroup } from '../button/button';
import { fieldDisabled, fieldFocus, fieldSizes, fieldSurface } from '../input-field/styles';
import { Popover } from '../popover/popover';
import { ToggleButton } from '../toggle-button/toggle-button';
import { ColorSwatch } from './color-swatch';
import type { Prettify } from '../../utilities/types';

const colorModes = ['RGB', 'HSL', 'HSB'] as const;

type SolidColorPickerProps = {
	/** The color value. Hex format is preferred, but HSL, HSB, and RGB are also supported. */
	value?: string | null;
	/** The change handler. */
	onChange: (value?: string) => void;
	/** Whether the color picker is disabled. */
	disabled?: boolean;
	/** The change end handler. */
	onChangeEnd?: (value?: string) => void;
	/** Whether the color picker allows transparency. Defaults to `false`. */
	allowTransparency?: boolean;
	/** The output format. Default is 'hex' (or 'hexa' if `allowTransparency` is true). */
	outputFormat?: ColorFormat;
	/** If `true`, the advanced options are hidden. */
	noAdvancedOptions?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

/**
 * A solid color picker.
 *
 * @component
 * @param {SolidColorPickerProps} props - Component props.
 *
 * @returns {JSX.Element} The SolidColorPicker component.
 *
 * @example
 * <SolidColorPicker
 * 	value={colorValue}
 * 	onChange={(color) => setColorValue(color)}
 * />
 */
export const SolidColorPicker = (props: Prettify<SolidColorPickerProps>) => {
	const { value: rawValue, onChange, disabled, onChangeEnd, allowTransparency = false, outputFormat, hidden, noAdvancedOptions } = props;

	const value = rawValue?.replace('transparent', 'rgba(0, 0, 0, 0)');
	const defaultColor = parseColor('#00000000').toFormat(allowTransparency ? 'hsla' : 'hsl');
	const modifiedValue = value && value.length > 1 ? parseColor(value) : defaultColor;
	const [color, setColor] = useState<Color>(modifiedValue.toFormat(allowTransparency ? 'hsla' : 'hsl'));
	const [colorMode, setColorMode] = useState<(typeof colorModes)[number]>('RGB');

	if (hidden) {
		return null;
	}

	const resolvedOutputFormat = outputFormat ?? (allowTransparency ? 'hexa' : 'hex');

	const applyColorChange = (nextColor: Color | null | undefined) => {
		const resolvedColor = nextColor ?? defaultColor;

		setColor(resolvedColor);
		onChange(nextColor?.toString(resolvedOutputFormat));
	};

	const applyColorChangeEnd = (nextColor: Color | null | undefined) => {
		const resolvedColor = nextColor ?? defaultColor;

		setColor(resolvedColor);
		onChangeEnd?.(nextColor?.toString(resolvedOutputFormat));
	};

	const valueInputClassName = clsx(fieldSurface, fieldFocus, fieldSizes.default, 'es:m-0 es:py-0 es:font-mono es:text-12!', disabled && fieldDisabled);
	const colorSurfaceClassName =
		'es:border es:border-gray-400 es:outline-offset-2 es:outline-color-900 es:focus-visible-within:outline-2 es:focus-visible-within:outline-solid es:disabled:bg-linear-to-r! es:disabled:from-canvas es:disabled:to-gray-200 es:forced-colors:border-[CanvasText] es:forced-colors:outline-[Highlight]';
	const colorThumbClassName =
		'es:size-20 es:rounded-full es:border es:border-white es:outline es:outline-black es:disabled:invisible es:forced-colors:border-[Canvas] es:forced-colors:outline-[CanvasText]';

	return (
		<div className='es:flex es:flex-col es:items-center es:gap-8'>
			<ColorArea
				value={color}
				xChannel='saturation'
				yChannel='lightness'
				className={clsx(colorSurfaceClassName, 'es:size-192 es:rounded-12')}
				onChange={applyColorChange}
				onChangeEnd={onChangeEnd ? applyColorChangeEnd : undefined}
				isDisabled={disabled}
			>
				<ColorThumb className={clsx(colorThumbClassName, 'es:motion-safe:transition-transform es:motion-safe:dragging:scale-110!')} />
			</ColorArea>

			<ColorSlider
				channel='hue'
				value={color}
				onChange={applyColorChange}
				isDisabled={disabled}
			>
				<SliderTrack className={clsx(colorSurfaceClassName, 'es:h-28 es:w-192 es:rounded-10')}>
					<ColorThumb className={clsx(colorThumbClassName, 'es:top-13 es:motion-safe:transition-transform es:motion-safe:dragging:scale-110!')} />
				</SliderTrack>
			</ColorSlider>

			{allowTransparency ? (
				<ColorSlider
					channel='alpha'
					value={color}
					onChange={applyColorChange}
					isDisabled={disabled}
				>
					<SliderTrack
						className={clsx(colorSurfaceClassName, 'es:h-28 es:w-192 es:rounded-10')}
						style={() => {
							const startColor = color.clone().withChannelValue('alpha', 0).toString('hsla');
							const endColor = color.clone().withChannelValue('alpha', 1).toString('hsla');

							return {
								background: `linear-gradient(to right, ${startColor}, ${endColor}), repeating-conic-gradient(rgb(204, 204, 204) 0%, rgb(204, 204, 204) 25%, white 0%, white 50%) 50% center / 14px 14px`,
							};
						}}
					>
						<ColorThumb className={clsx(colorThumbClassName, 'es:top-13')} />
					</SliderTrack>
				</ColorSlider>
			) : null}

			<Group
				aria-label={__('Color value', 'eightshift-ui-components')}
				className='es:flex es:items-center'
				isDisabled={disabled}
			>
				<ColorField
					value={color}
					onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
					aria-label={__('Hex color value', 'eightshift-ui-components')}
					isDisabled={disabled}
				>
					<Input className={clsx(valueInputClassName, 'es:block es:w-96', !noAdvancedOptions && 'es:rounded-e-none! es:focus-visible:relative es:focus-visible:z-10')} />
				</ColorField>

				<Popover.WithTrigger
					triggerButtonIcon={dropdownCaret}
					className='es:w-240 es:max-w-[calc(100vw-24px)]'
					triggerButtonProps={{
						disabled,
						'aria-label': __('Advanced color options', 'eightshift-ui-components'),
						tooltip: __('Advanced color options', 'eightshift-ui-components'),
						className: 'es:-ms-px es:w-24 es:h-32 es:rounded-s-none! es:icon:size-16! es:icon:stroke-[1.6]',
					}}
					hidden={noAdvancedOptions}
				>
					<ButtonGroup
						aria-label={__('Color mode', 'eightshift-ui-components')}
						type='segmented'
						className='es:mb-8'
					>
						{colorModes.map((mode) => (
							<ToggleButton
								key={mode}
								selected={colorMode === mode}
								onChange={() => setColorMode(mode)}
								disabled={disabled}
								className='es:flex-1'
							>
								{mode}
							</ToggleButton>
						))}
					</ButtonGroup>

					<ControlGroup
						hidden={colorMode !== 'RGB'}
						role='group'
						aria-label='RGB'
					>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='red'
						>
							<BaseControl
								icon={<ColorSwatch color='#ff0000' />}
								label={__('Red', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='green'
						>
							<BaseControl
								icon={<ColorSwatch color='#00ff00' />}
								label={__('Green', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='blue'
						>
							<BaseControl
								icon={<ColorSwatch color='#0000ff' />}
								label={__('Blue', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>
					</ControlGroup>

					<ControlGroup
						hidden={colorMode !== 'HSL'}
						role='group'
						aria-label='HSL'
					>
						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='hue'
						>
							<BaseControl
								icon={<ColorSwatch gradient='linear-gradient(to right, red, yellow, lime, cyan, blue, magenta)' />}
								label={__('Hue', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='saturation'
						>
							<BaseControl
								icon={<ColorSwatch gradient='linear-gradient(to right, var(--es-uic-gray-500), var(--es-uic-color-900))' />}
								label={__('Saturation', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='lightness'
						>
							<BaseControl
								icon={
									<ColorSwatch gradient='linear-gradient(to right, var(--es-uic-gray-100), var(--es-uic-gray-200), var(--es-uic-gray-300), var(--es-uic-gray-400), var(--es-uic-gray-500), var(--es-uic-gray-900), var(--es-uic-gray-1000), var(--es-uic-gray-1100), var(--es-uic-gray-1200), var(--es-uic-gray-1400))' />
								}
								label={__('Lightness', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>
					</ControlGroup>

					<ControlGroup
						hidden={colorMode !== 'HSB'}
						role='group'
						aria-label='HSB'
					>
						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='hue'
						>
							<BaseControl
								icon={<ColorSwatch gradient='linear-gradient(to right, red, yellow, lime, cyan, blue, magenta)' />}
								label={__('Hue', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='saturation'
						>
							<BaseControl
								icon={<ColorSwatch gradient='linear-gradient(to right, var(--es-uic-gray-500), var(--es-uic-color-900))' />}
								label={__('Saturation', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							isDisabled={disabled}
							channel='brightness'
						>
							<BaseControl
								icon={
									<ColorSwatch gradient='linear-gradient(to right, var(--es-uic-gray-100), var(--es-uic-gray-200), var(--es-uic-gray-300), var(--es-uic-gray-400), var(--es-uic-gray-500), var(--es-uic-gray-900), var(--es-uic-gray-1000), var(--es-uic-gray-1100), var(--es-uic-gray-1200), var(--es-uic-gray-1400))' />
								}
								label={__('Brightness', 'eightshift-ui-components')}
								labelAs={Label}
								inline
							>
								<Input className={clsx(valueInputClassName, 'es:w-68')} />
							</BaseControl>
						</ColorField>
					</ControlGroup>
				</Popover.WithTrigger>
			</Group>
		</div>
	);
};
