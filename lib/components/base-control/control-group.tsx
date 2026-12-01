import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { Children, cloneElement, forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactElement, type ReactNode, isValidElement, useEffect } from 'react';
import { useObjectRef } from 'react-aria';
import type { Prettify } from '../../utilities/types';

const controlGroupItemClasses = cva(
	[
		'es:min-h-40 es:p-9 es:data-container-tall:pt-11',
		'es:[--es-uic-inline-control-min-height:0px] es:[--es-uic-toggle-label-padding:0px]',
		'es:[--es-uic-container-label-inset:7px] es:data-container-tall:[--es-uic-container-label-inset:6px]',
		'es:forced-colors:outline es:forced-colors:-outline-offset-1 es:forced-colors:outline-[CanvasText]',
		'es:overridable:not-data-container-tall:content-center es:overridable:not-data-container-tall:items-center',
		'es:overridable:data-container-tall:content-start es:overridable:data-container-tall:items-start',
		'es:[--es-uic-container-field-align:center] es:data-container-tall:[--es-uic-container-field-align:start]',
	],
	{
		variants: {
			variant: {
				outline:
					'es:inset-shadow-[0_0_0_1px_light-dark(rgb(0_0_0/0.12),#fff3),0_0_0_2px_light-dark(rgb(255_255_255/0.1),rgb(255_255_255/0.06))] es:forced-colors:inset-shadow-none',
				secondary: 'es:bg-gray-200/35 es:inset-ring es:inset-ring-gray-400/50 es:forced-colors:inset-ring-0',
				primary: 'es:bg-color-900/6 es:inset-ring es:inset-ring-color-500/60 es:forced-colors:inset-ring-0',
				raised: 'es:bg-color-100 es:text-color-1400 es:[--es-uic-container-edge:var(--es-uic-color-300)] es:[--es-uic-container-highlight:light-dark(#fffc,#fff3)]',
				solid:
					'es:bg-[oklch(from_var(--es-uic-color-1000)_55%_c_h)] es:bg-[linear-gradient(to_bottom,transparent_30%,rgb(0_0_0/0.12))] es:text-white es:[--es-uic-container-edge:oklch(from_var(--es-uic-color-1000)_50%_c_h)] es:[--es-uic-container-highlight:#fff5] es:forced-colors:bg-none',
			},
			centered: {
				true: 'es:flex',
			},
			lessSpaceStart: { true: null },
			lessSpaceEnd: { true: null },
			standalone: {
				true: null,
				false: null,
			},
			horizontal: {
				true: null,
				false: null,
			},
			isChild: {
				true: null,
				false: null,
			},
		},
		compoundVariants: [
			{
				variant: ['raised', 'solid'],
				class:
					'es:inset-shadow-[0_-1px_var(--es-uic-container-edge),0_0_0_1px_var(--es-uic-container-edge),0_2px_var(--es-uic-container-highlight)] es:forced-colors:inset-shadow-none',
			},
			{ lessSpaceStart: false, class: 'es:ps-8' },
			{ lessSpaceStart: true, class: 'es:ps-5' },
			{ lessSpaceEnd: true, class: 'es:pe-6' },
			{
				standalone: false,
				class: 'es:rounded-4',
			},
			{
				isChild: false,
				standalone: false,
				horizontal: false,
				class: 'es:first:rounded-t-10 es:last:rounded-b-10',
			},
			{
				isChild: true,
				standalone: false,
				horizontal: false,
				class: 'es:[:first-child_>_&]:rounded-t-10 es:[:last-child_>_&]:rounded-b-10',
			},
			{
				isChild: false,
				standalone: false,
				horizontal: true,
				class: 'es:first:rounded-s-10 es:last:rounded-e-10',
			},
			{
				isChild: true,
				standalone: false,
				horizontal: true,
				class: 'es:[:first-child_>_&]:rounded-s-10 es:[:last-child_>_&]:rounded-e-10',
			},
			{
				isChild: false,
				standalone: true,
				class: 'es:rounded-8',
			},
		],
		defaultVariants: {
			variant: 'secondary',
			isChild: false,
			standalone: false,
			horizontal: false,
			centered: false,
			lessSpaceStart: false,
			lessSpaceEnd: false,
		},
	},
);

type ControlGroupItemVariantProps = VariantProps<typeof controlGroupItemClasses>;

export type ControlGroupItemProps<T extends ElementType = 'div'> = {
	/** The HTML element to render as the group. */
	as?: T;
	children?: ReactNode;
	/** Classes to pass to the container. */
	className?: string;
	/** If `true`, the container is not rendered. */
	hidden?: boolean;
	/** Surface style. Defaults to `invisible`, which adds no padding, minimum height, or surface styling. */
	variant?: NonNullable<ControlGroupItemVariantProps['variant']> | 'invisible';
	isChild?: boolean;
	/** If `true`, the container does not rely on a parent `ControlGroup` to adjust the border radius. */
	standalone?: boolean;
	/** If `true`, the container is adjusted for horizontal items. */
	horizontal?: boolean;
	/** If `true`, the content is centered vertically. */
	centered?: boolean;
	/** If `true`, the container has less space at the left (_start_). */
	lessSpaceStart?: boolean;
	/** If `true`, the container has less space at the right (_end_). */
	lessSpaceEnd?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

type ControlGroupItemComponent = <T extends ElementType = 'div'>(props: Prettify<ControlGroupItemProps<T> & { ref?: React.Ref<Element> }>) => ReactNode;

const ControlGroupItemBase = <T extends ElementType = 'div'>(props: ControlGroupItemProps<T>, ref: React.ForwardedRef<Element>) => {
	const { className, children, as, hidden, variant = 'invisible', isChild, standalone, horizontal, centered, lessSpaceStart, lessSpaceEnd, ...rest } = props;
	const ComponentToRender = as ?? 'div';
	const elementRef = useObjectRef(ref);

	useEffect(() => {
		const element = elementRef.current;
		const view = element?.ownerDocument.defaultView;
		if (variant === 'invisible' || !element || !view || !view.ResizeObserver) {
			return undefined;
		}

		const attribute = 'data-container-tall';
		const measure = () => {
			// Measure without the extra padding so it cannot keep a short row marked as tall.
			element.removeAttribute(attribute);
			const { height, minHeight } = view.getComputedStyle(element);
			element.toggleAttribute(attribute, Number.parseFloat(height) > Number.parseFloat(minHeight));
		};

		let frame = 0;
		const observer = new view.ResizeObserver(() => {
			view.cancelAnimationFrame(frame);
			frame = view.requestAnimationFrame(measure);
		});
		measure();
		observer.observe(element);

		return () => {
			observer.disconnect();
			view.cancelAnimationFrame(frame);
			element.removeAttribute(attribute);
		};
	}, [children, className, ComponentToRender, elementRef, hidden, lessSpaceEnd, variant]);

	if (hidden) {
		return null;
	}

	return (
		<ComponentToRender
			{...rest}
			// SAFETY: The forwarded Element ref targets the element selected by the polymorphic `as` prop.
			ref={elementRef as never}
			data-control-group-item={variant !== 'invisible' ? '' : undefined}
			data-control-group-invisible={variant === 'invisible' ? '' : undefined}
			className={clsx(
				variant === 'invisible' && 'es:[--es-uic-control-group-item-divider-space:5px]',
				variant !== 'invisible' && [
					'es:[--es-uic-control-group-item-divider-space:8px]',
					controlGroupItemClasses({ variant, isChild, horizontal, standalone, centered, lessSpaceStart, lessSpaceEnd }),
				],
				className,
			)}
		>
			{children}
		</ComponentToRender>
	);
};

/**
 * A container component to wrap other components, providing consistent styling and spacing.
 *
 * @component
 * @param {ControlGroupItemProps} props - Component props.
 *
 * @returns {JSX.Element} The ControlGroup.Item component.
 *
 * @example
 * <ControlGroup.Item variant="primary">
 * 	<p>This is a container with a subtle accent surface.</p>
 * </ControlGroup.Item>
 */
const ForwardedControlGroupItem = forwardRef(ControlGroupItemBase);
// SAFETY: ControlGroupItemComponent restores the generic `as` relationship erased by React.forwardRef.
const ControlGroupItem = ForwardedControlGroupItem as ControlGroupItemComponent & { displayName?: string };

ControlGroupItem.displayName = 'ControlGroup.Item';

type ControlGroupProps<T extends ElementType = 'div'> = {
	/** The HTML element to render as the container group. */
	as?: T;
	children?: ReactNode;
	/** Classes to pass to the container. */
	className?: string;
	/** Classes to pass to the wrapper element. */
	wrapClassName?: string;
	/** Label to display above the container group. */
	label?: ReactNode;
	/** If `true`, the container group is not rendered. */
	hidden?: boolean;
	/** If `true`, the container group is adjusted for horizontal items. */
	horizontal?: boolean;
	/** Adds a subtle 1px divider between direct children, except between adjacent items if either has a surface. Defaults to `false`. */
	dividers?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

type ControlGroupComponent = <T extends ElementType = 'div'>(props: Prettify<ControlGroupProps<T> & { ref?: React.Ref<Element> }>) => ReactNode;

const ControlGroupBase = <T extends ElementType = 'div'>(props: ControlGroupProps<T>, ref: React.ForwardedRef<Element>) => {
	const { className, children, as, hidden, horizontal, dividers, label, wrapClassName, ...rest } = props;
	const ComponentToRender = as ?? 'div';

	if (hidden) {
		return null;
	}

	const processedChildren = Children.toArray(children).reduce<ReactNode[]>((accumulator, child, index) => {
		if (isValidElement(child) && child.type === ControlGroupItem) {
			return [
				...accumulator,
				// SAFETY: A ControlGroup.Item accepts the horizontal prop added by ControlGroup.
				cloneElement(child as ReactElement<{ horizontal?: boolean }>, {
					horizontal,
					key: child.key ?? index,
				}),
			];
		}

		return [...accumulator, child];
	}, []);

	if (!processedChildren.filter(Boolean).length) {
		return null;
	}

	const inner = (
		<ComponentToRender
			{...rest}
			// SAFETY: The forwarded Element ref targets the element selected by the polymorphic `as` prop.
			ref={ref as never}
			className={clsx(
				'es:flex es:gap-3',
				!horizontal && ['es:flex-col', 'es:overridable:[&>[data-control-group-invisible]:not([hidden]):has(+[data-control-group-item]:not([hidden]))]:pb-9'],
				dividers && [
					'es:[--es-uic-control-group-divider-space:var(--es-uic-control-group-item-divider-space,8px)]',
					'es:overridable:[&>:not([hidden])~:not([hidden])]:relative',
					'es:[&>:not([hidden])~:not([hidden])]:before:pointer-events-none es:[&>:not([hidden])~:not([hidden])]:before:absolute',
					'es:[&>:not([hidden])~:not([hidden])]:before:border-gray-400/40 es:forced-colors:[&>:not([hidden])~:not([hidden])]:before:border-[CanvasText]',
					'es:[&>[data-control-group-item]:not([hidden])+:is([data-control-group-item],[data-control-group-invisible]):not([hidden])]:before:hidden',
					'es:[&>[data-control-group-invisible]:not([hidden])+[data-control-group-item]:not([hidden])]:before:hidden',
					!horizontal && [
						'es:[&>:not([hidden])~:not([hidden])]:before:inset-x-0 es:[&>:not([hidden])~:not([hidden])]:before:inset-bs-[calc(-1px-var(--es-uic-control-group-divider-space))] es:[&>:not([hidden])~:not([hidden])]:before:border-bs',
						'es:overridable:[&>:not([hidden])~:not([hidden],[data-control-group-item]:not([hidden])+:is([data-control-group-item],[data-control-group-invisible]),[data-control-group-invisible]:not([hidden])+[data-control-group-item])]:mbs-[calc(2*var(--es-uic-control-group-divider-space)-2px)]',
					],
					horizontal && [
						'es:[&>:not([hidden])~:not([hidden])]:before:inset-y-0 es:[&>:not([hidden])~:not([hidden])]:before:inset-s-[calc(-1px-var(--es-uic-control-group-divider-space))] es:[&>:not([hidden])~:not([hidden])]:before:border-s',
						'es:overridable:[&>:not([hidden])~:not([hidden],[data-control-group-item]:not([hidden])+:is([data-control-group-item],[data-control-group-invisible]),[data-control-group-invisible]:not([hidden])+[data-control-group-item])]:ms-[calc(2*var(--es-uic-control-group-divider-space)-2px)]',
					],
				],
				className,
			)}
		>
			{processedChildren}
		</ComponentToRender>
	);

	if (!label) {
		return inner;
	}

	return (
		<div className={wrapClassName}>
			<span className='es:mb-4 es:ml-8 es:inline-block es:text-12 es:font-normal es:text-gray-1000 es:font-roundness-100'>{label}</span>
			{inner}
		</div>
	);
};

/**
 * A container group component to wrap multiple ControlGroup.Item components, providing consistent spacing between them.
 *
 * @component
 * @param {ControlGroupProps} props - Component props.
 *
 * @returns {JSX.Element} The ControlGroup component.
 *
 * @example
 * <ControlGroup>
 * 	<ControlGroup.Item>First container</ControlGroup.Item>
 * 	<ControlGroup.Item>Second container</ControlGroup.Item>
 * </ControlGroup>
 */
const ForwardedControlGroup = forwardRef(ControlGroupBase);
// SAFETY: ControlGroupComponent restores the generic `as` relationship erased by React.forwardRef.
const TypedControlGroup = ForwardedControlGroup as ControlGroupComponent & { displayName?: string };

TypedControlGroup.displayName = 'ControlGroup';
export const ControlGroup = Object.assign(TypedControlGroup, { Item: ControlGroupItem });
