import { clsx } from 'clsx';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { RichLabel } from '../rich-label/rich-label';

export type EmptyStateProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
	/** Main message explaining why there is no content. */
	label: ReactNode;
	/** Optional explanation or next step. */
	subtitle?: ReactNode;
	/** Optional decorative icon. */
	icon?: ReactNode;
	/** Use an inline layout for small surfaces such as dropdowns. */
	compact?: boolean;
};

/** Explains why a list or other surface has no content. */
export const EmptyState = ({ label, subtitle, icon, compact = false, className, ...rest }: EmptyStateProps) => (
	<RichLabel
		{...rest}
		label={label}
		subtitle={subtitle}
		icon={icon && <span aria-hidden='true'>{icon}</span>}
		iconBackplate
		className={clsx('es:text-gray-1300', compact && 'es:p-8', !compact && 'es:flex-col es:gap-10 es:p-24', className)}
		labelSubtitleWrapClassName={clsx(!compact && 'es:items-center!')}
		labelClassName={clsx('es:font-semibold!', !compact && 'es:text-center')}
		subtitleClassName={clsx(!compact && 'es:text-center')}
	/>
);
