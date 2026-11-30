import { clsx } from 'clsx';
import { image } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';

type ImagePlaceholderImageMode = 'cover' | 'contain' | 'fill';

type ImagePlaceholderProps = {
	/** The image URL. */
	url?: string;
	/** The image alt text. */
	alt?: string;
	/** If `true`, the image within the placeholder will not be displayed, even if `url` is provided. */
	noImage?: boolean;
	className?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** Determines inner image display mode. Defaults to `'cover'`. */
	imageMode?: ImagePlaceholderImageMode;
};

/**
 * A simple image placeholder, with an empty state.
 *
 * @component
 * @param {ImagePlaceholderProps} props - Component props.
 *
 * @returns {JSX.Element} The ImagePlaceholder component.
 *
 * @example
 * <ImagePlaceholder url='https://example.com/image.jpg' alt='Image alt text' />
 */
export const ImagePlaceholder = (props: Prettify<ImagePlaceholderProps>) => {
	const { url, alt, noImage, className, hidden, imageMode = 'cover' } = props;
	const hasImage = Boolean(url && !noImage);

	if (hidden) {
		return null;
	}

	return (
		<div
			className={clsx(
				'es:relative es:grid es:grid-cols-1 es:grid-rows-1 es:overflow-hidden es:rounded-12',
				'es:*:col-start-1 es:*:col-end-1 es:*:row-start-1 es:*:row-end-1',
				'es:bg-gray-200 es:text-gray-900 es:forced-colors:outline es:forced-colors:outline-[CanvasText]',
				'es:overridable:size-80',
				className,
			)}
		>
			{hasImage && (
				<img
					className={clsx(
						'es:size-full! es:select-none es:[animation-fill-mode:forwards]',
						imageMode === 'cover' && 'es:object-cover',
						imageMode === 'contain' && 'es:object-contain',
						imageMode === 'fill' && 'es:object-fill',
						'es:motion-safe:motion-opacity-in-0 es:motion-safe:motion-duration-180',
					)}
					src={url}
					alt={alt}
				/>
			)}

			<div
				aria-hidden='true'
				className={clsx(
					'es:pointer-events-none es:absolute es:inset-0 es:rounded-[inherit] es:inset-shadow-[0_-1px_light-dark(#0002,#0004),0_0_0_1px_var(--es-uic-image-placeholder-edge,transparent),0_2px_light-dark(#fff5,#fff3)] es:forced-colors:hidden',
					'es:[--es-uic-image-placeholder-edge:color-mix(in_oklab,var(--es-uic-gray-400)_50%,transparent)]',
				)}
			/>

			<div
				className={clsx(
					'es:place-self-center es:justify-self-center es:[animation-fill-mode:forwards] es:icon:size-28',
					!hasImage && 'es:motion-safe:motion-opacity-in-0 es:motion-safe:motion-duration-180',
					hasImage && 'es:invisible',
				)}
			>
				{image}
			</div>
		</div>
	);
};
