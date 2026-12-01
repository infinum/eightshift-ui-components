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
	/** Icon backplate style. Defaults to `secondary`. */
	variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
	/** Use an inline layout for small surfaces such as dropdowns. */
	compact?: boolean;
	/** Optional buttons or links displayed below the message. */
	actions?: ReactNode;
	/** Show a subtle border around the empty state. */
	bordered?: boolean;
};

const iconVariants = {
	primary: 'es:bg-color-200 es:text-color-1400',
	secondary: 'es:bg-gray-200 es:text-gray-1200',
	outline: 'es:text-gray-1200 es:inset-ring es:inset-ring-gray-500',
	ghost: 'es:text-gray-1200',
};

/** Explains why a list or other surface has no content. */
export const EmptyState = ({ label, subtitle, icon, variant = 'secondary', compact = false, actions, bordered, className, ...rest }: EmptyStateProps) => (
	<div
		{...rest}
		className={clsx(
			'es:text-gray-1300',
			compact && 'es:p-8',
			!compact && 'es:p-24',
			bordered && 'es:rounded-12 es:border es:border-gray-400 es:forced-colors:border-[CanvasText]',
			className,
		)}
	>
		<RichLabel
			label={label}
			subtitle={subtitle}
			icon={
				icon && (
					<span
						aria-hidden='true'
						className={clsx(
							'es:grid es:w-fit es:place-items-center',
							variant !== 'ghost' && 'es:rounded-8 es:forced-colors:outline es:forced-colors:outline-[CanvasText]',
							variant !== 'ghost' && compact && 'es:p-5 es:icon:size-19',
							variant !== 'ghost' && !compact && 'es:p-8 es:icon:size-24',
							variant === 'ghost' && compact && 'es:p-2 es:icon:size-24',
							variant === 'ghost' && !compact && 'es:p-4 es:icon:size-32',
							iconVariants[variant],
						)}
					>
						{icon}
					</span>
				)
			}
			className={clsx(compact && 'es:gap-x-8', !compact && 'es:flex-col es:gap-10')}
			labelSubtitleWrapClassName={clsx(compact && 'es:gap-y-px', !compact && 'es:items-center! es:gap-y-4')}
			labelClassName={clsx('es:font-medium!', compact && 'es:text-12', !compact && 'es:text-center es:text-base')}
			subtitleClassName={clsx(compact && 'es:text-[0.6875rem]/[1.15]', !compact && 'es:text-center')}
		/>
		{actions && <div className={clsx('es:mt-12 es:flex es:flex-wrap es:items-center es:gap-8', !compact && 'es:justify-center')}>{actions}</div>}
	</div>
);
