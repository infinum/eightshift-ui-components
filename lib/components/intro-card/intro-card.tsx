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
export const IntroCard = ({ icon, title, subtitle, className, iconClassName, level = 3, hidden }: Prettify<IntroCardProps>) => {
	if (hidden) {
		return null;
	}

	return (
		<div className={clsx('es:relative es:overflow-clip', 'es:max-w-lg es:rounded-12 es:p-16', 'es:bg-color-900/5 es:inset-ring es:inset-ring-color-900/15', className)}>
			<Heading
				className='es:my-0! es:text-base es:font-[450] es:text-balance es:text-color-1400'
				level={level}
			>
				{title}
			</Heading>

			{subtitle && <p className='es:mt-4! es:mb-0! es:text-xs es:font-normal es:text-balance es:text-gray-900'>{subtitle}</p>}

			{icon && cloneElement(icon, { className: clsx('es:absolute es:-top-8 es:right-10 es:size-72 es:rotate-12 es:text-gray-900/10', iconClassName) })}
		</div>
	);
};
