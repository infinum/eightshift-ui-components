import { clsx } from 'clsx';
import { cloneElement, type ReactElement } from 'react';
import { Heading } from 'react-aria-components';
import type { Prettify } from '../../utilities/types';

type IntroCardProps = {
	className?: string;
	hidden?: boolean;
	/** Icon to show on the right. */
	icon?: ReactElement;
	/** Title to show. */
	title?: string;
	/** Subtitle to show. */
	subtitle?: string;
	/** Classes to pass to the icon. */
	iconClassName?: string;
	/** Heading level of the title. Defaults to `3`. */
	level?: number;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
};

/**
 * Component that provides an intro for an options page.
 *
 * @component
 * @param {IntroCardProps} props - Component props.
 *
 * @returns {JSX.Element} The IntroCard component.
 *
 * @example
 * <IntroCard title='Theme options' />
 */
export const IntroCard = ({ icon, title, subtitle, className, iconClassName, level = 3, flat, hidden }: Prettify<IntroCardProps>) => {
	if (hidden) {
		return null;
	}

	return (
		<div
			className={clsx(
				'es:relative es:overflow-clip',
				'es:max-w-lg es:rounded-2xl es:px-6 es:py-5',
				'es:bg-surface-100 es:inset-ring es:inset-ring-surface-600/5',
				!flat && 'es:shadow-xs es:shadow-black/5',
				className,
			)}
		>
			<Heading
				className='es:my-0! es:text-3xl es:font-normal es:text-accent-900 es:font-roundness-100'
				level={level}
			>
				{title}
			</Heading>

			{subtitle && <p className='es:my-0! es:mt-0.75 es:text-13 es:font-normal es:text-surface-500 es:font-roundness-0'>{subtitle}</p>}

			{icon && cloneElement(icon, { className: clsx('es:absolute es:-top-2 es:right-2.5 es:size-18 es:rotate-12 es:text-surface-500/10', iconClassName) })}
		</div>
	);
};
