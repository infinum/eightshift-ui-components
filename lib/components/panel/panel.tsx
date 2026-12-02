import { clsx } from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

export const Panel = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => (
	<div
		className={clsx('es:flex es:flex-col es:gap-12 es:p-16 es:[[role=tabpanel]>&]:pt-0', className)}
		{...props}
	/>
);
