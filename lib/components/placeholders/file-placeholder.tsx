import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { type ReactElement, type ReactNode } from 'react';
import { file } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';
import { RichLabel } from '../rich-label/rich-label';

type FilePlaceholderProps = {
	/** File type icon override. */
	icon?: ReactElement;
	/** Current file name. */
	fileName?: string;
	/** Optional text displayed below the file name. */
	subtitle?: ReactNode;
	/** Icon backplate style. Defaults to `secondary`. */
	variant?: 'primary' | 'secondary' | 'outline';
	/** Classes to pass to the component. */
	className?: string;
	children?: ReactNode;
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

/**
 * A simple file placeholder.
 *
 * @component
 * @param {FilePlaceholderProps} props - Component props.
 *
 * @returns {JSX.Element} The FilePlaceholder component.
 *
 * @example
 * <FilePlaceholder />
 *
 * @example
 * <FilePlaceholder fileName='demo.json' />
 */
export const FilePlaceholder = (props: Prettify<FilePlaceholderProps>) => {
	const { icon, fileName, subtitle, className, variant = 'secondary', children } = props;
	const label = fileName ?? (isStringValue(children) ? children : undefined) ?? __('No file selected', 'eightshift-ui-components');

	return (
		<RichLabel
			icon={
				<div
					className={clsx(
						'es:grid es:w-fit es:place-items-center es:rounded-8 es:p-8 es:forced-colors:outline es:forced-colors:outline-[CanvasText] es:icon:size-20',
						variant === 'primary' && 'es:bg-color-200 es:text-color-1400',
						variant === 'secondary' && 'es:bg-gray-200 es:text-gray-1200',
						variant === 'outline' && 'es:text-gray-1200 es:inset-ring es:inset-ring-gray-500',
					)}
				>
					{icon ?? file}
				</div>
			}
			label={label}
			subtitle={subtitle}
			labelClassName={clsx(fileName && 'es:font-mono')}
			className={clsx('es:gap-x-8', className)}
		/>
	);
};
