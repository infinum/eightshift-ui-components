import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Heading } from 'react-aria-components';
import type { Prettify } from '../../utilities/types';

type PageHeaderProps = {
	className?: string;
	hidden?: boolean;
	children?: ReactNode;
	/** If `true`, the header will be sticky (scroll with content). Make sure to pass a background color! */
	sticky?: boolean;
	/** Title to show. */
	title?: string;
	/** Controls to show on the right side of the header. */
	actions?: ReactNode;
	/** Heading level of the title. Defaults to `2`. */
	level?: number;
	/** If `true`, the width is limited. */
	limitWidth?: boolean;
};

/**
 * Component that provides a header for the top of an options page.
 *
 * @component
 * @param {PageHeaderProps} props - Component props.
 *
 * @returns {JSX.Element} The PageHeader component.
 *
 * @example
 * <PageHeader title='Theme options'>
 * 	...
 * </PageHeader>
 */
export const PageHeader = ({ children, sticky, title, className, actions, level = 2, limitWidth, hidden }: Prettify<PageHeaderProps>) => {
	if (hidden) {
		return null;
	}

	return (
		<div className={clsx('es:space-y-10', limitWidth && 'es:max-w-2xl', sticky && 'es:sticky es:top-0 es:z-10 es:bg-canvas', className)}>
			<div className='es:mb-40 es:flex es:flex-wrap es:items-center es:justify-between es:gap-x-32 es:gap-y-16'>
				<Heading
					className='es:m-0! es:text-2xl es:font-weight-450 es:text-gray-1200 es:font-roundness-100'
					level={level}
				>
					{title}
				</Heading>

				<div className='es:flex es:items-center es:gap-8'>{actions}</div>
			</div>

			{children}
		</div>
	);
};
