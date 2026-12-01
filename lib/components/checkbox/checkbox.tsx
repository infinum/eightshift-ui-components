import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { CheckboxButton, CheckboxField } from 'react-aria-components';
import { selectionIndicator } from '../selection-indicator';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

type CheckboxProps = Omit<
	Omit<ComponentPropsWithoutRef<typeof CheckboxField>, 'style' | 'render'> &
		Pick<ComponentPropsWithoutRef<typeof CheckboxButton>, 'style' | 'render' | 'onHoverStart' | 'onHoverChange' | 'onHoverEnd'>,
	'children' | 'className' | 'isDisabled' | 'isReadOnly' | 'isIndeterminate' | 'isSelected' | 'onChange'
> & {
	/** The checkbox icon. */
	icon?: ReactNode;
	/** The checkbox label. */
	label?: ReactNode;
	/** The checkbox subtitle. */
	subtitle?: ReactNode;
	/** Whether the checkbox is checked. */
	checked?: boolean;
	/** Whether the checkbox is disabled. */
	disabled?: boolean;
	/** Whether the checkbox is read-only. */
	readOnly?: boolean;
	/** Whether the checkbox is in an indeterminate state. */
	indeterminate?: boolean;
	/** The function to call when the checkbox is changed. */
	onChange?: (value: boolean) => void;
	/** Additional classes to add to the checkbox container. */
	className?: string;
	/** Additional classes to add to the label container. */
	labelClassName?: string;
	/** Whether the label should be aligned to the end. */
	alignEnd?: boolean;
	/** If `true`, the subtitle is shown after the label instead of below it. */
	inlineSubtitle?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	children?: ReactNode;
};

/**
 * A simple checkbox.
 *
 * @component
 * @param {CheckboxProps} props - Component props.
 *
 * @returns {JSX.Element} The Checkbox component.
 *
 * @example
 * <Checkbox
 * 	label='My label'
 * 	checked={myValue}
 * 	onChange={(value) => setMyValue(value)}
 * />
 */
export const Checkbox = (props: Prettify<CheckboxProps>) => {
	const {
		icon,
		label,
		subtitle,
		checked,
		disabled,
		readOnly,
		indeterminate,
		onChange,
		className,
		labelClassName,
		inlineSubtitle,
		alignEnd,
		children,
		hidden,
		style,
		render,
		onHoverStart,
		onHoverChange,
		onHoverEnd,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	return (
		<CheckboxField
			isDisabled={disabled}
			isIndeterminate={indeterminate}
			isReadOnly={readOnly}
			isSelected={checked ?? false}
			onChange={onChange}
			className='es:contents'
			{...other}
		>
			<CheckboxButton
				className={clsx('es:group es:flex es:w-fill es:items-center es:gap-8', className)}
				style={style}
				render={render}
				onHoverStart={onHoverStart}
				onHoverChange={onHoverChange}
				onHoverEnd={onHoverEnd}
			>
				{(state) => (
					<>
						{!alignEnd && (label || subtitle) && (
							<RichLabel
								icon={icon}
								label={label}
								subtitle={subtitle}
								className={labelClassName}
								inlineSubtitle={inlineSubtitle}
								fullSizeSubtitle
								fullWidth
								noColor
							/>
						)}
						<div
							className='es:grid es:size-32 es:shrink-0 es:place-items-center'
							aria-hidden='true'
						>
							<div className={clsx(selectionIndicator(state, state.isSelected || state.isIndeterminate), 'es:rounded-5')}>
								<svg
									className='es:size-14'
									viewBox='0 0 16 16'
									fill='none'
								>
									{state.isIndeterminate && (
										<path
											d='M2.5 8h11'
											stroke='currentColor'
											strokeWidth='2'
										/>
									)}
									{!state.isIndeterminate && (
										<path
											d='m3 8 3.2 3.2L13 4.5'
											pathLength='1'
											stroke='currentColor'
											strokeWidth='2'
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeDasharray='1'
											strokeDashoffset={state.isSelected ? 0 : 1}
											className='es:duration-200 es:motion-safe:transition-[stroke-dashoffset]'
										/>
									)}
								</svg>
							</div>
						</div>

						{alignEnd && (label || subtitle) && (
							<RichLabel
								icon={icon}
								label={label}
								subtitle={subtitle}
								className={clsx(subtitle && 'es:mt-5', labelClassName)}
								inlineSubtitle={inlineSubtitle}
								fullSizeSubtitle
								noColor
							/>
						)}

						{!(icon || label || subtitle) && children}
					</>
				)}
			</CheckboxButton>
		</CheckboxField>
	);
};
