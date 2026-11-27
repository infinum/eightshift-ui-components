import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { useState } from 'react';
import { ColorArea, ColorField, ColorSlider, ColorThumb, Input, SliderTrack, parseColor } from 'react-aria-components';
import type { Color, ColorFormat } from 'react-aria-components';

import { dropdownCaretAlt } from '../../icons/internal';
import { BaseControl } from '../base-control/base-control';
import { Popover } from '../popover/popover';
import { ColorSwatch } from './color-swatch';
import type { Prettify } from '../../utilities/types';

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

	const valueInputClassName = clsx(
		'es:leading-none',
		'es:border-none!',
		'es:max-w-56',
		'es:min-h-36',
		'es:px-12',
		'es:font-mono es:text-12',
		'es:rounded-lg es:focus:rounded-xl es:aria-[controls]:rounded-xl',
		'es:transition-plus',
		'es:any-focus:outline-hidden',
		'es:inset-ring!',
		'es:focus-visible:ring-2 es:focus-visible:ring-color-900/30',
		'es:focus-visible:text-color-1600 es:focus-visible:inset-ring-color-900',
		'es:focus:placeholder:text-gray-500',
		'es:inset-ring-gray-200',
		'es:focus:text-color-1600',
		'es:text-gray-1400',
		'es:placeholder:text-gray-900/80',
		'es:bg-gray-200 es:focus:bg-gray-100',
		'es:inset-ring-gray-300/15 es:hover:inset-ring-gray-300/65 es:focus:inset-ring-gray-300',
		'es:selection:bg-gray-200 es:selection:text-color-1200',
	);

	return (
		<div className='es:flex es:flex-col es:items-center es:gap-8'>
			<ColorArea
				value={color}
				xChannel='saturation'
				yChannel='lightness'
				className={clsx(
					'es:size-192 es:rounded-xl es:border es:border-gray-400 es:shadow-sm es:transition',
					'es:[&:has(>_[data-focus-visible="true"])]:ring-2 es:[&:has(>_[data-focus-visible="true"])]:ring-color-900/50',
					'es:disabled:bg-linear-to-r! es:disabled:from-canvas es:disabled:to-gray-200',
				)}
				onChange={applyColorChange}
				onChangeEnd={onChangeEnd ? applyColorChangeEnd : undefined}
				isDisabled={disabled}
			>
				<ColorThumb className='es:size-20 es:rounded-full es:border es:border-white es:shadow-[0_0_0_1px_black] es:transition es:disabled:invisible es:dragging:scale-110!' />
			</ColorArea>

			<ColorSlider
				channel='hue'
				value={color}
				onChange={applyColorChange}
				isDisabled={disabled}
			>
				<SliderTrack
					className={clsx(
						'es:h-28 es:w-192 es:rounded-10 es:border es:border-gray-400 es:shadow-sm',
						'es:[&:has(>_[data-focus-visible="true"])]:ring-2 es:[&:has(>_[data-focus-visible="true"])]:ring-color-900/50',
						'es:disabled:bg-linear-to-r! es:disabled:from-canvas es:disabled:to-gray-200',
					)}
				>
					<ColorThumb className='es:top-13 es:size-20 es:rounded-full es:border es:border-white es:shadow-[0_0_0_1px_black] es:transition es:disabled:invisible es:dragging:scale-110!' />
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
						className={clsx(
							'es:h-28 es:w-192 es:rounded-10 es:border es:border-gray-400 es:shadow-sm',
							'es:[&:has(>_[data-focus-visible="true"])]:ring-2 es:[&:has(>_[data-focus-visible="true"])]:ring-color-900/50',
							'es:disabled:bg-linear-to-r! es:disabled:from-canvas es:disabled:to-gray-200',
						)}
						style={() => {
							const startColor = color.clone().withChannelValue('alpha', 0).toString('hsla');
							const endColor = color.clone().withChannelValue('alpha', 1).toString('hsla');

							return {
								background: `linear-gradient(to right, ${startColor}, ${endColor}), repeating-conic-gradient(rgb(204, 204, 204) 0%, rgb(204, 204, 204) 25%, white 0%, white 50%) 50% center / 14px 14px`,
							};
						}}
					>
						<ColorThumb className='es:top-13 es:size-20 es:rounded-full es:border es:border-white es:shadow-[0_0_0_1px_black] es:transition es:disabled:invisible' />
					</SliderTrack>
				</ColorSlider>
			) : null}

			<div className='es:flex es:items-center es:justify-center es:gap-3'>
				<ColorField
					value={color}
					onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
					aria-label={__('Hex color value', 'eightshift-ui-components')}
					isDisabled={disabled}
				>
					<Input
						className={clsx(
							'es:leading-none',
							'es:w-80',
							'es:transition-plus',
							'es:any-focus:outline-hidden',
							'es:inset-ring',
							'es:focus-visible:ring-2 es:focus-visible:ring-color-900/30',
							'es:focus-visible:text-color-1600 es:focus-visible:inset-ring-color-900',
							'es:focus:placeholder:text-gray-500',
							'es:h-32',
							'es:px-12',
							'es:font-mono es:text-12',
							'es:bg-canvas',
							'es:bg-linear-to-b es:from-gray-200/0 es:from-25% es:to-gray-200/50',
							'es:hover:from-gray-200/0 es:hover:to-gray-200/50',
							'es:inset-ring-gray-500/50 es:hover:inset-ring-gray-400 es:focus:inset-ring-gray-500',
							'es:inset-shadow-sm es:inset-shadow-gray-200/50',
							'es:hover:placeholder:text-gray-500',
							'es:placeholder:text-gray-500',
							'es:shadow-xs es:shadow-black/5',
							'es:rounded-lg! es:focus:rounded-xl!',
							'es:border-none!',
						)}
					/>
				</ColorField>

				<Popover.WithTrigger
					triggerButtonIcon={dropdownCaretAlt}
					className='es:w-208 es:p-12'
					triggerButtonProps={{
						disabled,
						tooltip: __('Advanced color options', 'eightshift-ui-components'),
						className: 'es:w-24 es:h-32 es:icon:size-18!',
					}}
					hidden={noAdvancedOptions}
				>
					<BaseControl label='RGB'>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='red'
						>
							<BaseControl
								icon={
									<ColorSwatch
										color='#ff0000'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Red', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='green'
						>
							<BaseControl
								icon={
									<ColorSwatch
										color='#00ff00'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Green', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>
						<ColorField
							value={color.toFormat(allowTransparency ? 'rgba' : 'rgb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='blue'
						>
							<BaseControl
								icon={
									<ColorSwatch
										color='#0000ff'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Blue', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>
					</BaseControl>

					<BaseControl
						label='HSL'
						className='es:mt-12'
					>
						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='hue'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, red, yellow, lime, cyan, blue, magenta)'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Hue', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='saturation'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, var(--es-uic-gray-500), var(--es-uic-color-900))'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Saturation', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsla' : 'hsl')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='lightness'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, var(--es-uic-gray-100), var(--es-uic-gray-200), var(--es-uic-gray-300), var(--es-uic-gray-400), var(--es-uic-gray-500), var(--es-uic-gray-900), var(--es-uic-gray-1000), var(--es-uic-gray-1100), var(--es-uic-gray-1200), var(--es-uic-gray-1400))'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Lightness', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>
					</BaseControl>

					<BaseControl
						label='HSB'
						className='es:mt-12'
					>
						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='hue'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, red, yellow, lime, cyan, blue, magenta)'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Hue', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='saturation'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, var(--es-uic-gray-500), var(--es-uic-color-900))'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Saturation', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>

						<ColorField
							value={color.toFormat(allowTransparency ? 'hsba' : 'hsb')}
							onChange={(nextColor) => applyColorChange(nextColor?.toFormat('hsl'))}
							channel='brightness'
						>
							<BaseControl
								icon={
									<ColorSwatch
										gradient='linear-gradient(to right, var(--es-uic-gray-100), var(--es-uic-gray-200), var(--es-uic-gray-300), var(--es-uic-gray-400), var(--es-uic-gray-500), var(--es-uic-gray-900), var(--es-uic-gray-1000), var(--es-uic-gray-1100), var(--es-uic-gray-1200), var(--es-uic-gray-1400))'
										className='es:size-20!'
										flat
									/>
								}
								label={__('Brightness', 'eightshift-ui-components')}
								inline
							>
								<Input className={valueInputClassName} />
							</BaseControl>
						</ColorField>
					</BaseControl>
				</Popover.WithTrigger>
			</div>
		</div>
	);
};
