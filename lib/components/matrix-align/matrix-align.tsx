import { __ } from '@wordpress/i18n';
import clsx from 'clsx';
import { type ReactNode } from 'react';
import { RadioButton, RadioField, RadioGroup } from 'react-aria-components';
import { Icon } from '../../icons/internal';
import { camelCase, upperFirst } from '../../utilities';
import { BaseControl } from '../base-control/base-control';
import { fieldFocus, fieldSurface } from '../input-field/styles';
import { Popover } from '../popover/popover';
import { RichLabel } from '../rich-label/rich-label';
import { sliderThumbSurface } from '../slider/styles';
import type { Prettify } from '../../utilities/types';

type MatrixSize = '3x3' | '2x2';
type MatrixAlignValue = 'top left' | 'top center' | 'top right' | 'center left' | 'center center' | 'center right' | 'bottom left' | 'bottom center' | 'bottom right';

type MatrixAlignOption = {
	value: MatrixAlignValue;
	label: string;
	availableOn: MatrixSize[];
};

type MatrixAlignProps = {
	/** The size of the matrix. Can be either '3x3' or '2x2'. Defaults to `3x3`. */
	size?: MatrixSize;
	/** The currently selected value. */
	value: MatrixAlignValue;
	/** Function to run when the selection changes. */
	onChange: (value: string) => void;
	/** Tooltip text to display on the trigger button. Defaults to `Position`. */
	tooltip?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Icon to display within the button. */
	icon?: ReactNode;
	/** Subtitle to display. */
	subtitle?: ReactNode;
	'aria-label'?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

const allSizeOptions: MatrixAlignOption[] = [
	{
		value: 'top left',
		label: __('Top-left', 'eightshift-ui-components'),
		availableOn: ['3x3', '2x2'],
	},
	{
		value: 'top center',
		label: __('Top-center', 'eightshift-ui-components'),
		availableOn: ['3x3'],
	},
	{
		value: 'top right',
		label: __('Top-right', 'eightshift-ui-components'),
		availableOn: ['3x3', '2x2'],
	},
	{
		value: 'center left',
		label: __('Center-left', 'eightshift-ui-components'),
		availableOn: ['3x3'],
	},
	{
		value: 'center center',
		label: __('Center', 'eightshift-ui-components'),
		availableOn: ['3x3'],
	},
	{
		value: 'center right',
		label: __('Center-right', 'eightshift-ui-components'),
		availableOn: ['3x3'],
	},
	{
		value: 'bottom left',
		label: __('Bottom-left', 'eightshift-ui-components'),
		availableOn: ['3x3', '2x2'],
	},
	{
		value: 'bottom center',
		label: __('Bottom-center', 'eightshift-ui-components'),
		availableOn: ['3x3'],
	},
	{
		value: 'bottom right',
		label: __('Bottom-right', 'eightshift-ui-components'),
		availableOn: ['3x3', '2x2'],
	},
];

// SAFETY: This adapter exposes the Popover.WithTrigger props used by MatrixAlign and handled by the component at runtime.
const TypedTriggeredPopover = Popover.WithTrigger as (props: {
	children?: ReactNode;
	triggerButtonIcon?: ReactNode;
	triggerButtonProps?: {
		'aria-label'?: string;
		tooltip?: ReactNode;
	};
	showArrow?: boolean;
}) => ReactNode;

/**
 * A component that can provide a 3x3 or a 2x2 grid of positions to pick from.
 * Replaces the default Gutenberg `AlignmentMatrixControl` / `BlockAlignmentMatrixControl` / `BlockAlignmentMatrixToolbar`.
 *
 * @component
 * @param {MatrixAlignProps} props - Component props.
 *
 * @returns {JSX.Element} The MatrixAlign component.
 *
 * @example
 * <MatrixAlign
 * 	size='3x3'
 * 	value='top left'
 * 	onChange={setAlignment}
 * />
 */
export const MatrixAlign = (props: Prettify<MatrixAlignProps>) => {
	const { size = '3x3', value, onChange, tooltip = __('Position', 'eightshift-ui-components'), label, icon, subtitle, 'aria-label': ariaLabel, hidden } = props;

	if (hidden) {
		return null;
	}

	const sizeOptions = allSizeOptions.filter(({ availableOn }) => availableOn.includes(size));
	const selectedIndex = sizeOptions.findIndex(({ value: itemValue }) => itemValue === value);
	const currentItemLabel = sizeOptions[selectedIndex]?.label;
	const columns = size === '2x2' ? 2 : 3;

	let triggerTooltip: ReactNode = currentItemLabel;

	if (!label) {
		triggerTooltip = (
			<RichLabel
				label={tooltip}
				subtitle={currentItemLabel}
				noColor
			/>
		);
	}

	return (
		<BaseControl
			icon={icon}
			label={label}
			subtitle={subtitle}
			inline
		>
			<TypedTriggeredPopover
				showArrow
				triggerButtonIcon={<Icon icon={`position${size}${upperFirst(camelCase(value))}`} />}
				triggerButtonProps={{
					'aria-label': ariaLabel ?? (isStringValue(label) ? label : __('Position', 'eightshift-ui-components')),
					tooltip: triggerTooltip,
				}}
			>
				<div
					data-alignment-surface=''
					className={clsx(fieldSurface, 'es:p-6')}
					onPointerMove={(event) => {
						const surface = event.currentTarget;
						if (!surface.hasPointerCapture(event.pointerId)) return;
						const target = surface.ownerDocument
							.elementsFromPoint(event.clientX, event.clientY)
							.find((element) => element.hasAttribute('data-alignment-position') && surface.contains(element));
						const next = target?.getAttribute('data-alignment-position');
						if (next && next !== value) onChange(next);
					}}
				>
					<RadioGroup
						aria-label={isStringValue(tooltip) ? tooltip : __('Position', 'eightshift-ui-components')}
						value={value}
						onChange={onChange}
						orientation='horizontal'
						className={clsx('es:relative es:grid', size === '2x2' && 'es:grid-cols-2', size === '3x3' && 'es:grid-cols-3')}
					>
						{sizeOptions.map(({ value: itemValue, label: itemLabel }) => (
							<RadioField
								aria-label={itemLabel}
								key={itemValue}
								autoFocus={itemValue === value}
								value={itemValue}
								className='es:contents'
							>
								<RadioButton
									data-alignment-position={itemValue}
									className={clsx('es:group es:grid es:size-36 es:cursor-pointer es:place-items-center es:rounded-8', fieldFocus)}
								>
									{({ isSelected }) =>
										!isSelected && (
											<span
												aria-hidden='true'
												className='es:size-6 es:rounded-full es:bg-gray-900 es:group-hover:bg-color-1100 es:forced-colors:bg-[CanvasText]'
											/>
										)
									}
								</RadioButton>
							</RadioField>
						))}
						{selectedIndex >= 0 && (
							<span
								aria-hidden='true'
								className={clsx(
									sliderThumbSurface(false),
									'es:absolute es:-translate-1/2 es:touch-none es:active:cursor-grabbing es:rtl:translate-x-1/2',
									'es:motion-safe:transition-[inset-inline-start,top] es:motion-safe:duration-150 es:motion-safe:ease-out',
								)}
								style={{
									insetInlineStart: `${(((selectedIndex % columns) + 0.5) / columns) * 100}%`,
									top: `${((Math.floor(selectedIndex / columns) + 0.5) / columns) * 100}%`,
								}}
								onPointerDown={(event) => {
									if (!event.isPrimary || event.button !== 0) return;
									event.currentTarget.closest('[data-alignment-surface]')?.setPointerCapture(event.pointerId);
								}}
							/>
						)}
					</RadioGroup>
				</div>

				<div className='es:pt-6 es:pb-4 es:text-center es:text-12 es:text-gray-1000'>{currentItemLabel}</div>
			</TypedTriggeredPopover>
		</BaseControl>
	);
};
