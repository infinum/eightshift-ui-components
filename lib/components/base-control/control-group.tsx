import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { Children, cloneElement, forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactElement, type ReactNode, isValidElement, useEffect, useId } from 'react';
import { useObjectRef } from 'react-aria';
import type { Prettify } from '../../utilities/types';

const controlGroupItemClasses = cva(
	[
		'es:min-h-40 es:p-9 es:data-container-tall:pt-11',
		'es:[--es-uic-inline-control-min-height:0px] es:[--es-uic-toggle-label-padding:0px]',
		'es:overridable:not-data-container-tall:content-center es:overridable:not-data-container-tall:items-center',
		'es:overridable:data-container-tall:content-start es:overridable:data-container-tall:items-start',
		'es:[--es-uic-container-field-align:center] es:data-container-tall:[--es-uic-container-field-align:start]',
	],
	{
		variants: {
			variant: {
				outline: 'es:inset-shadow-[0_0_0_1px_light-dark(rgb(0_0_0/0.12),#fff3),0_0_0_2px_light-dark(rgb(255_255_255/0.1),rgb(255_255_255/0.06))]',
				secondary: 'es:bg-gray-200/25 es:inset-ring es:inset-ring-gray-400/40',
				primary: 'es:bg-color-900/6 es:inset-ring es:inset-ring-color-500/60',
				raised: 'es:bg-color-100 es:text-color-1400 es:[--es-uic-container-edge:var(--es-uic-color-300)] es:[--es-uic-container-highlight:light-dark(#fffc,#fff3)]',
				solid:
					'es:bg-[oklch(from_var(--es-uic-color-1000)_55%_c_h)] es:bg-[linear-gradient(to_bottom,transparent_30%,rgb(0_0_0/0.12))] es:text-white es:[--es-uic-container-edge:oklch(from_var(--es-uic-color-1000)_50%_c_h)] es:[--es-uic-container-highlight:#fff5]',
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
				class: 'es:inset-shadow-[0_-1px_var(--es-uic-container-edge),0_0_0_1px_var(--es-uic-container-edge),0_2px_var(--es-uic-container-highlight)]',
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
	/** Surface style. Defaults to `secondary`. */
	variant?: NonNullable<ControlGroupItemVariantProps['variant']>;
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
	const { className, children, as, hidden, variant = 'secondary', isChild, standalone, horizontal, centered, lessSpaceStart, lessSpaceEnd, ...rest } = props;
	const ComponentToRender = as ?? 'div';
	const elementRef = useObjectRef(ref);

	useEffect(() => {
		const element = elementRef.current;
		const view = element?.ownerDocument.defaultView;
		if (!element || !view || !view.ResizeObserver) {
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
			data-control-group-item=''
			className={clsx(controlGroupItemClasses({ variant, isChild, horizontal, standalone, centered, lessSpaceStart, lessSpaceEnd }), className)}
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
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

type ControlGroupComponent = <T extends ElementType = 'div'>(props: Prettify<ControlGroupProps<T> & { ref?: React.Ref<Element> }>) => ReactNode;

const ControlGroupBase = <T extends ElementType = 'div'>(props: ControlGroupProps<T>, ref: React.ForwardedRef<Element>) => {
	const { className, children, as, hidden, horizontal, label, wrapClassName, ...rest } = props;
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
			className={clsx('es:flex es:gap-3', !horizontal && 'es:flex-col', className)}
		>
			{processedChildren}
		</ComponentToRender>
	);

	if (!label) {
		return inner;
	}

	return (
		<div className={wrapClassName}>
			<div className='es:mb-10 es:text-12 es:font-[450] es:text-gray-1000'>{label}</div>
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
type ControlGroupSectionProps = ComponentPropsWithoutRef<'div'> & {
	/** Visible label for the group of full-width controls. */
	label: ReactNode;
	/** Decorative icon shown before the label. */
	icon?: ReactNode;
	/** Supporting text shown beside the label. */
	subtitle?: ReactNode;
};

const ControlGroupSection = forwardRef<HTMLDivElement, ControlGroupSectionProps>(({ label, icon, subtitle, children, className, ...rest }, ref) => {
	const labelId = useId();
	const subtitleId = useId();

	return (
		<div
			role='group'
			aria-labelledby={labelId}
			aria-describedby={subtitle ? subtitleId : undefined}
			{...rest}
			ref={ref}
			data-control-group-section=''
			className={clsx('es:min-w-0 es:overridable:[[data-control-group-section]:not([hidden])+&]:mt-16', className)}
		>
			<div className='es:mb-10 es:flex es:items-baseline es:gap-6 es:text-12 es:font-medium es:text-color-1200'>
				{icon && (
					<span
						aria-hidden='true'
						className='es:flex es:shrink-0 es:self-center es:icon:size-12'
					>
						{icon}
					</span>
				)}
				<span id={labelId}>{label}</span>
				{subtitle && (
					<span
						id={subtitleId}
						className='es:text-[0.6875rem] es:font-normal es:text-color-1200/75'
					>
						{subtitle}
					</span>
				)}
			</div>
			<div className='es:flex es:flex-col es:gap-10'>{children}</div>
		</div>
	);
});

ControlGroupSection.displayName = 'ControlGroup.Section';
export const ControlGroup = Object.assign(TypedControlGroup, { Item: ControlGroupItem, Section: ControlGroupSection });
