import { clsx } from 'clsx';
import { type HTMLAttributes, type ReactNode, useContext } from 'react';
import { reorderGrabberV } from '../../icons/internal';
import { DraggableContext } from './draggable-context';
import type { Prettify } from '../../utilities/types';

type DraggableHandleProps = HTMLAttributes<HTMLDivElement> & {
	children?: ReactNode;
	/** Classes to pass to the handle. */
	className?: string;
};

/**
 * A Draggable item handle.
 *
 * @component
 * @param {DraggableHandleProps} props - Component props.
 *
 * @returns {JSX.Element} The DraggableHandle component.
 *
 * @example
 * <DraggableHandle />
 */
export const DraggableHandle = (props: Prettify<DraggableHandleProps>) => {
	const { className, children, ...rest } = props;
	const { handleRef, status } = useContext(DraggableContext);

	return (
		<div
			className={clsx(
				'es:flex es:h-20 es:w-16 es:items-center es:justify-center es:rounded-sm es:bg-gray-100 es:text-gray-900/80 es:inset-ring es:inset-ring-gray-500/10 es:transition-plus es:hover:rounded-md',
				'es:shadow-2xs es:shadow-gray-1400/2',
				'es:icon:size-16 es:icon:shrink-0',
				'es:active:rounded-xl es:active:bg-gray-200 es:active:text-color-900 es:active:inset-ring-color-900/30',
				'es:any-focus:outline-hidden',
				status !== 'dragging' && 'es:focus:ring-2 es:focus:ring-color-900/30 es:focus:inset-ring-color-900',
				'es:hover:text-color-1100',
				status === 'dragging' && 'es:border-color-1000! es:bg-color-900! es:text-on-accent! es:shadow-sm es:ring-3 es:shadow-black/5 es:ring-color-900/50',
				className,
			)}
			ref={handleRef}
			{...rest}
		>
			{children ?? reorderGrabberV}
		</div>
	);
};
