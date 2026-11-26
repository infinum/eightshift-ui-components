import { clsx } from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

export const Panel = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => (
	<div
		className={clsx('es:flex es:flex-col es:gap-3 es:p-4', className)}
		{...props}
	/>
);
