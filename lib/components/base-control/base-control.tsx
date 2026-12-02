import { clsx } from 'clsx';
import { Children, type ElementType, type ReactNode, useEffect, useRef } from 'react';
import { ButtonContext, Text } from 'react-aria-components';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

export type BaseControlProps = {
	/** Icon to display in the label. */
	icon?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Subtitle to display below the label. */
	subtitle?: ReactNode;
	/** Action to show beside the label, including in inline layouts. Takes precedence over `actions`. */
	action?: ReactNode;
	/** Actions to show to the right of the label. */
	actions?: ReactNode;
	/** Help text to show below the component. */
	help?: ReactNode;
	children?: ReactNode;
	/** If `true`, the component is displayed inline - icon/label/subtitle are on the left, the passed content is on the right. */
	inline?: boolean;
	/** Classes to pass to the main element wrapper. */
	className?: string;
	/** Classes to pass to the control container. */
	controlContainerClassName?: string;
	/** Classes to pass to the label container. */
	labelContainerClassName?: string;
	/** Classes to pass to the label. */
	labelClassName?: string;
	/** If `true`, the label expands to fill up the whole width, instead of taking up only the space it needs. */
	fullWidthLabel?: boolean;
	/** If `true`, the help text is not inset. */
	noHelpInset?: boolean;
	/** If provided, the label (includes icon and subtitle) will be rendered as this element. */
	labelAs?: ElementType;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

// SAFETY: This adapter preserves RichLabel's polymorphic runtime props while exposing the subset used by BaseControl.
const TypedRichLabel = RichLabel as <T extends ElementType = 'div'>(props: {
	icon?: ReactNode;
	iconClassName?: string;
	label?: ReactNode;
	subtitle?: ReactNode;
	fullWidth?: boolean;
	as?: T;
	className?: string;
	noColor?: boolean;
}) => ReactNode;

/**
 * Component that allows wrapping components with a common layout that includes a label and optional icon, subtitle, actions, and help text.
 *
 * @component
 * @param {BaseControlProps} props - Component props.
 *
 * @returns {JSX.Element} The BaseControl component.
 *
 * @example
 * <BaseControl label='My component' icon={myIcon}>
 * 	<div>Content</div>
 * </BaseControl>
 */
export const BaseControl = (props: Prettify<BaseControlProps>) => {
	const {
		icon,
		label,
		subtitle,
		action,
		actions,
		help,
		children,
		inline,
		className,
		controlContainerClassName,
		labelContainerClassName,
		labelClassName,
		noHelpInset,
		fullWidthLabel,
		labelAs,
		hidden,
	} = props;

	const actionContent = action ?? actions;
	const inlineRowRef = useRef<HTMLDivElement>(null);
	const hasInlineRow = Boolean(inline && !hidden && children && (label || icon || subtitle || actionContent));

	useEffect(() => {
		const row = inlineRowRef.current;
		const view = row?.ownerDocument.defaultView;
		if (!hasInlineRow || !row?.closest('[data-control-group-item]') || !view?.ResizeObserver) {
			return undefined;
		}

		const attribute = 'data-inline-control-short';
		const observer = new view.ResizeObserver(([entry]) => {
			row.toggleAttribute(attribute, (entry?.borderBoxSize?.[0]?.blockSize ?? row.offsetHeight) <= 32);
		});
		observer.observe(row, { box: 'border-box' });

		return () => {
			observer.disconnect();
			row.removeAttribute(attribute);
		};
	}, [hasInlineRow]);

	if (!children || hidden) {
		return null;
	}

	if (!(label || icon || subtitle || actionContent)) {
		return children;
	}

	const renderedChildren = Children.toArray(children).filter(Boolean);
	const hasMultipleChildren = renderedChildren.length > 1;

	return (
		<div className={className}>
			<div
				ref={inlineRowRef}
				className={clsx(
					'es:flex es:gap-4',
					inline &&
						'es:data-inline-control-short:[--es-uic-container-field-align:center] es:overridable:min-h-(--es-uic-inline-control-min-height,36px) es:overridable:[align-items:var(--es-uic-container-field-align,center)]',
					!inline && 'es:mb-6 es:items-center',
					labelContainerClassName,
				)}
			>
				{(label || icon || subtitle) && (
					<TypedRichLabel
						icon={icon}
						label={label}
						subtitle={subtitle}
						fullWidth={fullWidthLabel}
						as={labelAs}
						className={labelClassName}
						noColor
					/>
				)}

				{actionContent && (
					<div className={clsx('es:flex es:items-center es:gap-4', inline && 'es:mr-auto es:ml-4', !inline && 'es:ml-auto')}>
						{/* Keep action buttons independent of any surrounding Select trigger. */}
						<ButtonContext.Provider value={null}>{actionContent}</ButtonContext.Provider>
					</div>
				)}

				{inline && <div className={clsx('es:ml-auto es:flex es:items-center es:gap-4', hasInlineRow && 'es:ps-12', controlContainerClassName)}>{children}</div>}
			</div>

			{!inline && hasMultipleChildren && <div className={clsx('es:space-y-4', controlContainerClassName)}>{children}</div>}
			{!inline && !hasMultipleChildren && children}

			{help && (
				<Text
					className={clsx('es:mt-6 es:inline-block es:text-sm es:font-normal es:text-gray-900 es:font-roundness-0', !noHelpInset && 'es:pl-4')}
					slot='description'
				>
					{help}
				</Text>
			)}
		</div>
	);
};
