import type { JSX } from 'react';
import { clsx } from 'clsx';

interface SpinnerProps {
	className?: string;
}

/**
 * An accent-colored loading arc on a neutral track. The arc stays still when reduced motion is enabled.
 *
 * @component
 * @param {SpinnerProps} props - Spinner props.
 *
 * @returns {JSX.Element} The Spinner component.
 *
 * @example
 * <Spinner />
 */
export const Spinner = ({ className }: SpinnerProps): JSX.Element => (
	<div className={clsx('es:anim-duration-1000 es:motion-safe:animate-spin', 'es:spinner-4 es:size-32 es:rounded-full es:text-color-1000', className)} />
);
