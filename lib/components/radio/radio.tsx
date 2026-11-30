import { clsx } from 'clsx';
import { Children, cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { Label, RadioButton as ReactAriaRadioButton, RadioField, RadioGroup } from 'react-aria-components';
import { selectionIndicator } from '../selection-indicator';
import { BaseControl } from '../base-control/base-control';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

type RadioButtonGroupOrientation = 'horizontal' | 'vertical';
type RadioButtonGroupDesign = 'default' | 'segmented';
type InternalRadioButtonDesign = RadioButtonGroupDesign | 'segmentedHorizontal';

type RadioButtonProps = Omit<
	Omit<ComponentPropsWithoutRef<typeof RadioField>, 'style' | 'render'> &
		Pick<ComponentPropsWithoutRef<typeof ReactAriaRadioButton>, 'style' | 'render' | 'onHoverStart' | 'onHoverChange' | 'onHoverEnd'>,
	'children' | 'className' | 'isDisabled'
> & {
	/** The checkbox icon. */
	icon?: ReactNode;
	/** The checkbox label. */
	label?: ReactNode;
	/** The checkbox subtitle. */
	subtitle?: ReactNode;
	/** Whether the checkbox is disabled. */
	disabled?: boolean;
	/** Additional classes to add to the checkbox container. */
	className?: string;
	/** Additional classes to add to the label container. */
	labelClassName?: string;
	/** Whether the label should be aligned to the end. */
	alignEnd?: boolean;
	/** @deprecated Remove this prop. It no longer changes the appearance. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** If `true`, the subtitle is shown after the label instead of below it. */
	inlineSubtitle?: boolean;
	design?: InternalRadioButtonDesign;
	children?: ReactNode;
};

const RadioButtonComponent = (props: Prettify<RadioButtonProps>) => {
	const {
		icon,
		label,
		subtitle,
		disabled,
		className,
		labelClassName,
		design = 'default',
		alignEnd,
		children,
		inlineSubtitle,
		flat: _flat,
		hidden,
		style,
		render,
		onHoverStart,
		onHoverChange,
		onHoverEnd,
		...rest
	} = props;

	if (hidden) {
		return null;
	}

	const segmented = design !== 'default';

	return (
		<RadioField
			isDisabled={disabled}
			className='es:group/radio-option es:contents'
			{...rest}
		>
			<ReactAriaRadioButton
				className={({ isSelected, isDisabled }) =>
					clsx(
						'es:flex es:gap-8',
						!segmented && 'es:items-center-safe es:py-6',
						segmented && 'es:min-w-0 es:rounded-12 es:p-12 es:inset-ring es:motion-safe:transition-colors es:forced-colors:border es:forced-colors:border-[ButtonBorder]',
						segmented && subtitle && 'es:min-h-52 es:items-start',
						segmented && !subtitle && 'es:min-h-42 es:items-center',
						design === 'segmentedHorizontal' && 'es:flex-1',
						segmented && (!isSelected || isDisabled) && 'es:bg-canvas es:inset-ring-gray-300',
						segmented &&
							isSelected &&
							!isDisabled &&
							'es:bg-[color-mix(in_oklab,var(--es-uic-canvas),var(--es-uic-color-100)_35%)] es:inset-ring-color-500 es:forced-colors:border-[Highlight]',
						className,
					)
				}
				style={style}
				render={render}
				onHoverStart={onHoverStart}
				onHoverChange={onHoverChange}
				onHoverEnd={onHoverEnd}
			>
				{(state) => (
					<>
						{alignEnd && (label || subtitle || icon) ? (
							<RichLabel
								icon={icon}
								label={label}
								subtitle={subtitle}
								className={clsx(!segmented && subtitle && 'es:mt-5', labelClassName)}
								labelSubtitleWrapClassName={segmented ? 'es:min-w-0 es:gap-y-4 es:leading-18' : undefined}
								inlineSubtitle={inlineSubtitle}
								fullWidth
								fullSizeSubtitle
								noColor
							/>
						) : null}

						<div
							aria-hidden='true'
							className={clsx(selectionIndicator(state, state.isSelected), 'es:rounded-full')}
						>
							<span
								className={clsx(
									'es:size-6 es:rounded-full es:bg-current es:duration-200 es:motion-safe:transition-[scale,opacity]',
									!state.isSelected && 'es:scale-0 es:opacity-0',
								)}
							/>
						</div>

						{!alignEnd ? (
							<RichLabel
								icon={alignEnd && icon}
								label={label}
								subtitle={subtitle}
								className={clsx(labelClassName, (segmented ? state.isDisabled : disabled) && 'es:text-gray-400')}
								labelSubtitleWrapClassName={segmented ? 'es:min-w-0 es:gap-y-4 es:leading-18' : undefined}
								inlineSubtitle={inlineSubtitle}
								fullSizeSubtitle
								noColor
							/>
						) : null}

						{!(icon || label || subtitle) ? children : null}
					</>
				)}
			</ReactAriaRadioButton>
		</RadioField>
	);
};

/**
 * A simple radio button.
 *
 * @component
 * @param {RadioButtonProps} props - Component props.
 *
 * @returns {JSX.Element} The RadioButton component.
 *
 * @see {@link RadioButtonGroup} for usage example.
 */
export const RadioButton = Object.assign(RadioButtonComponent, {
	displayName: 'RadioButton',
});

type RadioButtonChildElement = ReactElement<RadioButtonProps> & { type: { displayName?: string } };

type RadioButtonGroupProps = Omit<ComponentPropsWithoutRef<typeof RadioGroup>, 'children' | 'className' | 'isDisabled' | 'isReadOnly' | 'value' | 'onChange' | 'orientation'> & {
	/** Icon to show before the label. */
	icon?: ReactNode;
	/** Label to show above the control. */
	label?: ReactNode;
	/** Help text displayed below the control. */
	help?: ReactNode;
	/** Actions to show to the right of the label. */
	actions?: ReactNode;
	/** Subtitle to show below the label. */
	subtitle?: ReactNode;
	/** Orientation of the radio buttons. Defaults to `vertical`. */
	orientation?: RadioButtonGroupOrientation;
	/** Design of the radio buttons. Defaults to `default`. */
	design?: RadioButtonGroupDesign;
	/** Whether the radio button group is disabled. */
	disabled?: boolean;
	/** Whether the radio button group is read-only. */
	readOnly?: boolean;
	/** Value of the currently selected radio button. */
	value?: string;
	/** Function to call when the value of the selected radio button changes. */
	onChange?: (value: string) => void;
	/** Additional classes to add to the group container. */
	className?: string;
	/** Additional classes to add to the label container. */
	labelClassName?: string;
	/** @deprecated Remove this prop. It no longer changes the appearance. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	children?: ReactNode;
};

/**
 * A group of radio buttons.
 * This component is required to control radio buttons.
 *
 * Each radio button should have a `value` set.
 *
 * @component
 * @param {RadioButtonGroupProps} props - Component props.
 *
 * @returns {JSX.Element} The RadioButtonGroup component.
 *
 * @example
 * const [value, setValue] = useState('first');
 *
 * <RadioButtonGroup
 * 	label='My radio buttons'
 * 	value={value}
 * 	onChange={setValue}
 * >
 * 	<RadioButton value='first' label='First option' />
 * 	<RadioButton value='second' label='Second option' />
 * </RadioButtonGroup>
 */
export const RadioButtonGroup = (props: Prettify<RadioButtonGroupProps>) => {
	const {
		icon,
		help,
		label,
		actions,
		subtitle,
		orientation = 'vertical',
		design = 'default',
		disabled,
		readOnly,
		value,
		onChange,
		children,
		className,
		labelClassName,
		flat: _flat,
		hidden,
		...rest
	} = props;

	if (hidden) {
		return null;
	}

	const mappedChildren = Children.toArray(children).map((child, index) => {
		// SAFETY: React component types may expose the displayName assigned to RadioButton.
		if (!isValidElement(child) || (child.type as { displayName?: string })?.displayName !== 'RadioButton') {
			return child;
		}

		// SAFETY: A child identified as RadioButton accepts the cloned group presentation props.
		const radioChild = child as RadioButtonChildElement;

		return cloneElement(radioChild, {
			design: orientation === 'horizontal' && design === 'segmented' ? 'segmentedHorizontal' : design,
			key: radioChild.props.value ?? radioChild.key ?? index,
		});
	});

	return (
		<RadioGroup
			className={clsx('es:w-fill', className)}
			isDisabled={disabled}
			isReadOnly={readOnly}
			onChange={onChange}
			value={value}
			orientation={orientation}
			{...rest}
		>
			<BaseControl
				icon={icon}
				label={label}
				subtitle={subtitle}
				actions={actions}
				help={help}
				labelAs={Label}
				className={labelClassName}
			>
				<div
					className={clsx(
						'es:flex',
						orientation === 'horizontal' && 'es:items-stretch',
						orientation === 'vertical' && 'es:flex-col',
						orientation === 'horizontal' && design === 'default' && 'es:gap-x-16',
						design === 'segmented' && 'es:gap-8',
						orientation === 'vertical' && design === 'default' && 'es:gap-3',
					)}
				>
					{mappedChildren}
				</div>
			</BaseControl>
		</RadioGroup>
	);
};
