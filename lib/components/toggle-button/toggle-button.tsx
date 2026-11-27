import { buttonLayout, getButtonAppearance, type ButtonSize, type ButtonType } from '../button/styles';
import clsx from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { ToggleButton as ReactAriaToggleButton } from 'react-aria-components';
import { Tooltip } from '../tooltip/tooltip';
import type { Prettify } from '../../utilities/types';

type ReactAriaToggleButtonProps = ComponentPropsWithoutRef<typeof ReactAriaToggleButton>;
type TooltipComponentProps = ComponentPropsWithoutRef<typeof Tooltip>;

type ToggleButtonProps = Omit<ReactAriaToggleButtonProps, 'children' | 'className' | 'isSelected' | 'isDisabled' | 'onChange'> & {
	children?: ReactNode;
	/** Icon to display within the button. */
	icon?: ReactNode;
	/** The size of the button. Defaults to `default`. */
	size?: ButtonSize;
	/** The type of the button. Defaults to `primary`. */
	type?: ButtonType;
	/** If `true`, the button is disabled. */
	disabled?: boolean;
	/** Classes to pass to the button. */
	className?: string;
	/** Tooltip text to display on hover. */
	tooltip?: string | boolean;
	/** Whether the button is selected. */
	selected: boolean;
	/** Function to run when the toggle state changes. */
	onChange?: (value: boolean) => void;
	/** Classes to pass to the tooltip wrapper. */
	wrapperClassName?: string;
	/** Props to pass to the tooltip. */
	tooltipProps?: TooltipComponentProps;
	/** If `true`, filled states keep their border without inset shading. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

// SAFETY: This adapter preserves Tooltip's runtime props while exposing the children and wrapper props used here.
const TypedTooltip = Tooltip as (props: TooltipComponentProps & { children?: ReactNode; wrapperClassName?: string }) => ReactNode;

/**
 * A simple toggle button component.
 *
 * @component
 * @param {ToggleButtonProps} props - Component props.
 *
 * @returns {JSX.Element} The ToggleButton component.
 *
 * @example
 * const [selected, setSelected] = useState(false);
 *
 * <ToggleButton
 * 	selected={selected}
 * 	onChange={setSelected}
 * 	icon={myIcon}
 * />
 *
 * @example
 * <ToggleButton
 * 	selected={selected}
 * 	onChange={setSelected}
 * 	icon={myIcon}
 * >
 * 	My button
 * </ToggleButton>
 */
export const ToggleButton = (props: Prettify<ToggleButtonProps>) => {
	const {
		children,
		icon,
		size = 'default',
		type = 'primary',
		disabled,
		className,
		tooltip: rawTooltip,
		selected,
		onChange,
		wrapperClassName,
		tooltipProps,
		flat,
		hidden,
		'aria-label': ariaLabel,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	let tooltip = rawTooltip;

	if (rawTooltip === true && isStringValue(ariaLabel) && ariaLabel.length > 0) {
		tooltip = ariaLabel;
	}

	const selection = type === 'ghost' || type === 'outline' ? 'quiet' : 'accent';

	const component = (
		<ReactAriaToggleButton
			isSelected={selected}
			onChange={onChange}
			isDisabled={disabled}
			aria-label={ariaLabel}
			className={buttonLayout({
				hasIcon: Boolean(icon),
				iconOnly: Boolean(icon && !children),
				size,
				className: clsx(getButtonAppearance({ type, selected: selected ? selection : undefined, disabled, flat }), className),
			})}
			{...other}
		>
			{icon}
			{children}
		</ReactAriaToggleButton>
	);

	if (!tooltip || tooltip === true) {
		return component;
	}

	return (
		<TypedTooltip
			text={tooltip}
			wrapperClassName={wrapperClassName}
			{...tooltipProps}
		>
			{component}
		</TypedTooltip>
	);
};
