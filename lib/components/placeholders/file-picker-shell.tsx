import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { file, imageError } from '../../icons/internal';
import { image as imageIcon } from '../../icons/ui-icons/image';
import type { Prettify } from '../../utilities/types';
import { truncateMiddle } from '../../utilities';
import { SmartImage } from '../smart-image/smart-image';

type SmartImageRenderer = Exclude<ComponentPropsWithoutRef<typeof SmartImage>['children'], ReactNode>;
type FilePickerShellRender = (
	context: Pick<Parameters<SmartImageRenderer>[0], 'dominantColors' | 'isDark' | 'isTransparent' | 'hasAnalysed'> & { hasError?: boolean },
) => ReactNode;

type SharedShellProps = {
	/** Current file URL. */
	url?: string;
	/** Classes to pass to the preview. */
	className?: string;
	/** Content to display if no file is selected. */
	noUrlContent?: ReactNode;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

type FileShellProps = SharedShellProps &
	Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
		/** Icon to display in the preview. Defaults to the file icon. */
		icon?: ReactNode;
		children?: ReactNode;
	};

type ImageShellProps = SharedShellProps & {
	/** Actions, or a renderer that receives image analysis and error state. */
	children?: ReactNode | FilePickerShellRender;
};

const shellFrame =
	'es:after:pointer-events-none es:after:absolute es:after:inset-0 es:after:rounded-[inherit] es:after:inset-shadow-[0_-2px_2px_light-dark(#0001,#0003),0_0_0_1px_var(--es-uic-file-shell-edge,var(--es-uic-gray-300)),0_2px_light-dark(#fff5,#fff3)]';

const framedShellClass =
	'es:group es:relative es:isolate es:flex es:flex-col es:gap-8 es:overflow-clip es:rounded-16 es:border es:border-transparent es:bg-[color-mix(in_oklab,var(--es-uic-canvas),var(--es-uic-gray-100)_50%)] es:p-8';

const isRenderFunction = (value: ImageShellProps['children']): value is FilePickerShellRender => Object.prototype.toString.call(value) === '[object Function]';

const renderEmptyShell = (content: ReactNode) => {
	if (!content) {
		return null;
	}

	return <div className='es:grid es:w-full es:auto-cols-fr es:grid-flow-col es:gap-8 es:p-px'>{content}</div>;
};

/** Preview a generic file and render its actions. */
const FileShell = ({ url, icon = file, children, className, noUrlContent, hidden, ...rest }: Prettify<FileShellProps>) => {
	if (hidden) {
		return null;
	}

	if (!url && !noUrlContent) {
		return null;
	}

	return (
		<div
			{...rest}
			className={clsx(framedShellClass, 'es:justify-between', shellFrame, className)}
		>
			<div className='es:flex es:min-h-72 es:grow es:items-center-safe es:justify-center es:gap-8 es:rounded-12 es:bg-canvas/50 es:px-8 es:py-8 es:font-mono es:text-12 es:text-gray-1100 es:inset-shadow-[0_1px_4px_light-dark(#0002,#0006),0_0_0_1px_var(--es-uic-gray-300)] es:icon:size-24 es:icon:text-gray-900'>
				<span
					aria-hidden='true'
					className={clsx('es:grid es:shrink-0 es:place-items-center', !url && 'es:rounded-8 es:bg-gray-200 es:p-8')}
				>
					{icon}
				</span>
				{url && <span className='es:min-w-0 es:truncate'>{truncateMiddle(url, 34)}</span>}
			</div>

			{url && Boolean(children) && <div className='es:flex es:items-center-safe es:gap-8 es:p-px'>{children}</div>}
			{!url && renderEmptyShell(noUrlContent)}
		</div>
	);
};

/** Preview an image with SmartImage and render its actions. */
const ImageShell = ({ url, children, className, noUrlContent, hidden }: Prettify<ImageShellProps>) => {
	if (hidden) {
		return null;
	}

	if (!url) {
		if (!noUrlContent) {
			return null;
		}

		return (
			<div className={clsx(framedShellClass, 'es:aspect-3-2 es:w-full es:shrink-0', shellFrame, className)}>
				<div className='es:grid es:grow es:place-items-center'>
					<span
						aria-hidden='true'
						className='es:grid es:place-items-center es:rounded-8 es:bg-gray-200 es:p-8 es:text-gray-1000 es:icon:size-24'
					>
						{imageIcon}
					</span>
				</div>
				{renderEmptyShell(noUrlContent)}
			</div>
		);
	}

	return (
		<ImagePreview
			key={url}
			url={url}
			className={className}
		>
			{children}
		</ImagePreview>
	);
};

const ImagePreview = ({ url, children, className }: Pick<ImageShellProps, 'children' | 'className'> & { url: string }) => {
	const [loadFailed, setLoadFailed] = useState(false);

	return (
		<SmartImage
			src={url}
			alt=''
			onError={() => setLoadFailed(true)}
			onLoad={() => setLoadFailed(false)}
			className={({ hasAnalysed, isTransparent, transparencyInfo, isDark }) =>
				clsx(
					hasAnalysed && isTransparent && url && 'es:p-16',
					hasAnalysed && isTransparent && isDark && 'es:mx-auto es:object-contain',
					hasAnalysed && isTransparent && !isDark && 'es:mx-auto es:object-contain',
					hasAnalysed && isTransparent && (transparencyInfo?.left || transparencyInfo?.right) && 'es:w-full!',
					hasAnalysed && isTransparent && (transparencyInfo?.top || transparencyInfo?.bottom) && 'es:h-full!',
					hasAnalysed && !isTransparent && 'es:aspect-3-2 es:w-full! es:object-cover',
					hasAnalysed && 'es:h-fill! es:grow',
					hasAnalysed && isTransparent && 'es:rounded-12',
					loadFailed && 'es:hidden',
				)
			}
		>
			{({ image, dominantColors, isDark, hasAnalysed, isTransparent, hasError }) => {
				const broken = hasError || loadFailed;
				const ready = !broken && hasAnalysed;
				const dominantDisplayColor = dominantColors?.find((color) => (color.saturation ?? 0) > 0.25) || dominantColors?.[0];

				return (
					<div
						className={clsx(
							'es:relative es:isolate es:grid es:aspect-3-2 es:grid-cols-1 es:flex-col es:justify-between es:gap-y-8 es:overflow-clip es:rounded-16 es:transition',
							ready && !isTransparent && 'es:group es:grid-rows-1',
							((ready && isTransparent) || broken) && 'es:h-fit es:grid-rows-[minmax(0,1fr)_auto] es:p-8',
							!broken && !ready && 'es:shimmer-dark es:bg-gray-200',
							broken && 'es:bg-gray-100 es:[--es-uic-file-shell-edge:var(--es-uic-gray-200)]',
							(ready || broken) && shellFrame,
							className,
						)}
						style={
							ready && isTransparent
								? {
										backgroundColor: `color-mix(in srgb, ${dominantDisplayColor?.color || '#ffffff'} ${dominantDisplayColor?.isDark ? 5 : 25}%, ${dominantDisplayColor?.isDark ? '#ffffff' : '#000000'})`,
									}
								: {}
						}
					>
						{!hasError ? image : null}

						{broken && (
							<div
								role='status'
								className='es:flex es:min-h-64 es:flex-col es:items-center es:justify-center es:gap-8 es:text-center es:text-sm es:text-gray-1100 es:icon:size-24'
							>
								{imageError}
								{__('Image could not be loaded', 'eightshift-ui-components')}
							</div>
						)}

						{children ? (
							<div
								className={clsx(
									'es:flex es:items-center-safe es:gap-8',
									!broken &&
										!isTransparent &&
										'es:absolute es:inset-x-8 es:bottom-8 es:translate-y-[125%] es:transition-transform es:ease-spring-smooth es:group-hover:translate-y-0 es:has-focus-visible:translate-y-0 es:has-aria-expanded:translate-y-0',
								)}
							>
								{isRenderFunction(children)
									? children({
											dominantColors: broken ? undefined : dominantColors,
											isDark: broken ? undefined : isDark,
											isTransparent: !broken && isTransparent,
											hasAnalysed: ready,
											hasError: broken,
										})
									: children}
							</div>
						) : null}
					</div>
				);
			}}
		</SmartImage>
	);
};

/** File and image preview shells. */
export const FilePickerShell = { File: FileShell, Image: ImageShell };
