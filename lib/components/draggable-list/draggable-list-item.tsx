import { clsx } from 'clsx';
import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { HStack } from '../layout/hstack';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

type DraggableListItemProps = HTMLAttributes<HTMLDivElement> & {
	children?: ReactNode;
	/** Allow the row contents and controls to wrap onto multiple lines. */
	allowWrap?: boolean;
	/** Icon to display in the label. */
	icon?: ReactElement;
	/** Label to display. */
	label?: string;
	/** Plain-text name for drag previews and accessibility. */
	textValue?: string;
	/** Subtitle to display. */
	subtitle?: string;
	/** Classes to pass to the label. */
	className?: string;
	iconClassName?: string;
	labelClassName?: string;
	subtitleClassName?: string;
	labelContainerClassName?: string;
};

type DraggableListItemHandleProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	children?: ReactNode;
	/** Classes to pass to the handle. */
	className?: string;
};

/**
 * A DraggableList item.
 *
 * @component
 * @param {DraggableListItemProps} props - Component props.
 *
 * @returns {JSX.Element} The DraggableListItem component.
 *
 * @see {@link DraggableList} for usage example.
 */
export const DraggableListItem = (props: Prettify<DraggableListItemProps>) => {
	const {
		children,
		allowWrap = false,
		icon,
		label,
		textValue: _textValue,
		subtitle,
		className,
		iconClassName,
		labelClassName,
		subtitleClassName,
		labelContainerClassName,
		...rest
	} = props;

	return (
		<HStack
			className={clsx('es:group es:w-fill', className)}
			{...rest}
			noWrap={!allowWrap}
		>
			<RichLabel
				icon={icon}
				label={label}
				subtitle={subtitle}
				className={clsx('es:mr-auto es:min-h-36', !allowWrap && 'es:min-w-0', labelContainerClassName)}
				iconClassName={iconClassName}
				labelSubtitleWrapClassName={clsx(!allowWrap && 'es:min-w-0 es:wrap-anywhere')}
				labelClassName={labelClassName}
				subtitleClassName={subtitleClassName}
				fullWidth
			/>

			{children}
		</HStack>
	);
};

/**
 * A Draggable item handle.
 *
 * @component
 * @param {DraggableListItemHandleProps} props - Component props.
 *
 * @returns {JSX.Element} The DraggableListItemHandle component.
 *
 * @example
 * <DraggableListItemHandle />
 */
export const DraggableListItemHandle = (props: Prettify<DraggableListItemHandleProps>) => {
	const { className, children, ...rest } = props;

	return (
		<button
			className={
				className ??
				'es:relative es:h-24 es:w-8 es:items-center es:justify-center es:self-center es:rounded-4 es:border es:border-gray-400 es:bg-gray-100 es:transition es:after:absolute es:after:inset-0 es:after:m-auto es:after:h-16 es:after:w-px es:after:bg-gray-300 es:after:transition es:after:content-[""] es:hover:border-color-900 es:hover:bg-color-500 es:hover:after:bg-color-900'
			}
			{...rest}
			data-movable-handle
			tabIndex={-1}
		>
			{children}
		</button>
	);
};
