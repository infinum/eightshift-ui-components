import { clsx } from 'clsx';
import { type ReactElement, type ReactNode } from 'react';
import { image } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';

type MediaPlaceholderStyle = 'default' | 'simple';
type MediaPlaceholderSize = 'auto' | 'default' | 'large' | 'fullWidth' | 'fullHeight' | 'full' | 'video';

type MediaPlaceholderProps = {
	/** Style of the image placeholder. Defaults to `'default'`. */
	style?: MediaPlaceholderStyle;
	/** Size of the image placeholder. Defaults to `'default'`. */
	size?: MediaPlaceholderSize;
	/** Classes to pass to the component. */
	className?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** Icon to show within the placeholder. */
	icon?: ReactElement;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** Text to show below the icon. */
	helpText?: string | ReactElement;
	children?: ReactNode;
};

/**
 * A simple media placeholder, with an empty state.
 *
 * @component
 * @param {MediaPlaceholderProps} props - Component props.
 *
 * @returns {JSX.Element} The MediaPlaceholder component.
 *
 * @example
 * <MediaPlaceholder />
 */
export const MediaPlaceholder = (props: Prettify<MediaPlaceholderProps>) => {
	const { style = 'default', size = 'default', className, icon, helpText, children, flat, hidden } = props;

	if (hidden) {
		return null;
	}

	const styleClassName = {
		default: [
			'es:rounded-2xl es:bg-gray-200 es:text-gray-1100',
			'es:inset-ring es:inset-ring-gray-400/60',
			'es:bg-linear-to-b es:from-gray-1000/2 es:to-gray-900/16 es:from-25%',
			'es:inset-shadow-sm es:inset-shadow-gray-100/30',
			!flat && 'es:shadow-xs es:shadow-black/5',
		],
		simple: 'es:rounded-2xl es:inset-ring es:inset-ring-gray-300/75 es:bg-gray-100 es:text-gray-1100 es:bg-linear-to-br es:from-gray-200/5 es:to-gray-200/40',
	} satisfies Record<MediaPlaceholderStyle, string | Array<string | false | undefined>>;

	const sizeClassName = {
		auto: '',
		default: 'es:size-80',
		large: 'es:size-160',
		fullWidth: 'es:w-full',
		fullHeight: 'es:h-full',
		full: 'es:size-full',
		video: 'es:w-full es:aspect-video',
	} satisfies Record<MediaPlaceholderSize, string>;

	return (
		<div className={clsx('es:flex es:flex-col es:items-center es:justify-center es:gap-8 es:overflow-hidden es:p-8', styleClassName[style], sizeClassName[size], className)}>
			<div className='es:icon:size-28'>{icon ?? image}</div>

			{helpText && <div className='es:text-sm es:text-gray-900'>{helpText}</div>}

			{children && <div className='es:mt-8 es:flex es:items-center es:gap-x-8 es:gap-y-10 es:text-sm'>{children}</div>}
		</div>
	);
};
