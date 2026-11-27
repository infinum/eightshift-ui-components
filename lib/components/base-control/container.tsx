import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { Children, cloneElement, forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactElement, type ReactNode, isValidElement } from 'react';
import type { Prettify } from '../../utilities/types';

const containerClasses = cva('es:inset-ring', {
	variants: {
		elevated: {
			true: 'es:shadow-sm es:inset-shadow-sm es:shadow-black/5',
		},
		primary: {
			true: 'es:rounded-full',
		},
		compact: {
			false: 'es:min-h-52 es:py-8',
			true: 'es:min-h-36 es:py-4',
		},
		centered: {
			true: 'es:flex es:items-center',
		},
		lessSpaceStart: {
			true: 'es:pl-8',
			false: 'es:pl-12',
		},
		lessSpaceEnd: {
			true: 'es:pr-8',
			false: 'es:pr-12',
		},
		accent: {
			true: null,
			false: null,
		},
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
			primary: false,
			standalone: false,
			class: 'es:rounded-md',
		},
		{
			isChild: false,
			primary: false,
			standalone: false,
			horizontal: false,
			class: 'es:first:rounded-t-2xl es:last:rounded-b-2xl',
		},
		{
			isChild: true,
			primary: false,
			standalone: false,
			horizontal: false,
			class: 'es:[:first-child_>_&]:rounded-t-2xl es:[:last-child_>_&]:rounded-b-2xl',
		},
		{
			isChild: false,
			primary: false,
			standalone: false,
			horizontal: true,
			class: 'es:first:rounded-l-2xl es:last:rounded-r-2xl',
		},
		{
			isChild: true,
			primary: false,
			standalone: false,
			horizontal: true,
			class: 'es:[:first-child_>_&]:rounded-l-2xl es:[:last-child_>_&]:rounded-r-2xl',
		},
		{
			isChild: false,
			primary: false,
			standalone: true,
			class: 'es:rounded-2xl',
		},
		{
			accent: false,
			elevated: false,
			class: ['es:bg-canvas es:bg-linear-to-b es:from-gray-100/75 es:from-25% es:to-gray-200/50 es:inset-ring-gray-300/50', 'es:inset-shadow-sm es:inset-shadow-white/30'],
		},
		{
			accent: true,
			elevated: false,
			class: 'es:bg-gray-200/80 es:text-color-1400 es:inset-ring-gray-300',
		},
		{
			accent: false,
			elevated: true,
			class: 'es:bg-gray-200 es:inset-shadow-white/50 es:inset-ring-gray-300',
		},
		{
			accent: true,
			elevated: true,
			class: ['es:bg-gray-200 es:bg-linear-to-r es:from-color-500/10 es:to-color-500/12', 'es:text-color-1400 es:inset-shadow-white/50 es:inset-ring-color-1000/10'],
		},
	],
	defaultVariants: {
		accent: false,
		elevated: false,
		primary: false,
		isChild: false,
		compact: false,
		standalone: false,
		horizontal: false,
		centered: false,
		lessSpaceStart: false,
		lessSpaceEnd: false,
	},
});

type ContainerVariantProps = VariantProps<typeof containerClasses>;

export type ContainerProps<T extends ElementType = 'div'> = {
	/** The HTML element to render as the group. */
	as?: T;
	children?: ReactNode;
	/** Classes to pass to the container. */
	className?: string;
	/** If `true`, the container is not rendered. */
	hidden?: boolean;
	/** If `true`, the container is colored with the accent color. */
	accent?: boolean;
	/** If `true`, the container has _elevated_ styling (shadows, highlights on borders). */
	elevated?: boolean;
	/** If `true`, the container has _primary_ styling (fully rounded). */
	primary?: boolean;
	isChild?: boolean;
	/** If `true`, the container is rendered with a more compact height. */
	compact?: boolean;
	/** If `true`, the container does not rely on a parent `ContainerGroup` to adjust the border radius. */
	standalone?: boolean;
	/** If `true`, the container is adjusted for horizontal items. */
	horizontal?: boolean;
	/** If `true`, the content is centered vertically. */
	centered?: boolean;
	/** If `true`, the container has less space at the left (_start_). */
	lessSpaceStart?: boolean;
	/** If `true`, the container has less space at the right (_end_). */
	lessSpaceEnd?: boolean;
} & ContainerVariantProps &
	Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

type ContainerComponent = <T extends ElementType = 'div'>(props: Prettify<ContainerProps<T> & { ref?: React.Ref<Element> }>) => ReactNode;

const ContainerBase = <T extends ElementType = 'div'>(props: ContainerProps<T>, ref: React.ForwardedRef<Element>) => {
	const { className, children, as, hidden, accent, elevated, primary, isChild, compact, standalone, horizontal, centered, lessSpaceStart, lessSpaceEnd, ...rest } = props;
	const ComponentToRender = as ?? 'div';

	if (hidden) {
		return null;
	}

	return (
		<ComponentToRender
			{...rest}
			// SAFETY: The forwarded Element ref targets the element selected by the polymorphic `as` prop.
			ref={ref as never}
			className={clsx(containerClasses({ accent, elevated, primary, isChild, compact, horizontal, standalone, centered, lessSpaceStart, lessSpaceEnd }), className)}
		>
			{children}
		</ComponentToRender>
	);
};

/**
 * A container component to wrap other components, providing consistent styling and spacing.
 *
 * @component
 * @param {ContainerProps} props - Component props.
 *
 * @returns {JSX.Element} The Container component.
 *
 * @example
 * <Container accent elevated>
 * 	<p>This is a container with accent and elevated styles.</p>
 * </Container>
 */
const ForwardedContainer = forwardRef(ContainerBase);
// SAFETY: ContainerComponent restores the generic `as` relationship erased by React.forwardRef.
const TypedContainer = ForwardedContainer as ContainerComponent & { displayName?: string };

TypedContainer.displayName = 'Container';
export { TypedContainer as Container };

type ContainerGroupProps<T extends ElementType = 'div'> = {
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

type ContainerGroupComponent = <T extends ElementType = 'div'>(props: Prettify<ContainerGroupProps<T> & { ref?: React.Ref<Element> }>) => ReactNode;

const ContainerGroupBase = <T extends ElementType = 'div'>(props: ContainerGroupProps<T>, ref: React.ForwardedRef<Element>) => {
	const { className, children, as, hidden, horizontal, label, wrapClassName, ...rest } = props;
	const ComponentToRender = as ?? 'div';

	if (hidden) {
		return null;
	}

	const processedChildren = Children.toArray(children).reduce<ReactNode[]>((accumulator, child, index) => {
		// SAFETY: React component types may expose the displayName assigned below.
		if (isValidElement(child) && (child.type as { displayName?: string })?.displayName === 'Container') {
			return [
				...accumulator,
				// SAFETY: A child identified as Container accepts the horizontal prop added by ContainerGroup.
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
			className={clsx('es:flex es:gap-2', !horizontal && 'es:flex-col', className)}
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
 * A container group component to wrap multiple Container components, providing consistent spacing between them.
 *
 * @component
 * @param {ContainerGroupProps} props - Component props.
 *
 * @returns {JSX.Element} The ContainerGroup component.
 *
 * @example
 * <ContainerGroup>
 * 	<Container>First container</Container>
 * 	<Container>Second container</Container>
 * </ContainerGroup>
 */
const ForwardedContainerGroup = forwardRef(ContainerGroupBase);
// SAFETY: ContainerGroupComponent restores the generic `as` relationship erased by React.forwardRef.
const TypedContainerGroup = ForwardedContainerGroup as ContainerGroupComponent & { displayName?: string };

TypedContainerGroup.displayName = 'ContainerGroup';
export { TypedContainerGroup as ContainerGroup };
