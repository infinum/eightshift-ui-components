import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { file } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';
import { truncateMiddle } from '../../utilities';
import { SmartImage } from '../smart-image/smart-image';

type ShellType = 'image' | 'file';

type SmartImageRenderer = Exclude<ComponentPropsWithoutRef<typeof SmartImage>['children'], ReactNode>;
type FilePickerShellRender = (context: Pick<Parameters<SmartImageRenderer>[0], 'dominantColors' | 'isDark' | 'isTransparent'> & { hasError?: boolean }) => ReactNode;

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

type FilePickerShellProps = Omit<FileShellProps, 'children'> &
	ImageShellProps & {
		/** Preview mode. Defaults to `file`. */
		type?: ShellType;
	};

const isRenderFunction = (value: ImageShellProps['children']): value is FilePickerShellRender => Object.prototype.toString.call(value) === '[object Function]';

const renderEmptyShell = (content: ReactNode) => {
	if (!content) {
		return null;
	}

	return <div className='es:grid es:w-full es:auto-cols-fr es:grid-flow-col es:gap-2 es:p-px'>{content}</div>;
};

/** Preview a generic file and render its actions. */
const FileShell = ({ url, icon = file, children, className, noUrlContent, hidden, ...rest }: Prettify<FileShellProps>) => {
	if (hidden) {
		return null;
	}

	if (!url) {
		return renderEmptyShell(noUrlContent);
	}

	return (
		<div
			{...rest}
			className={clsx(
				'es:group es:relative es:isolate es:flex es:flex-col es:justify-between es:gap-2 es:overflow-clip es:rounded-2xl es:border es:border-surface-200 es:bg-surface-50 es:p-2',
				className,
			)}
		>
			<div className='es:flex es:grow es:flex-col es:items-center-safe es:justify-center es:gap-2 es:rounded-xl es:bg-white/50 es:px-2 es:py-4 es:font-mono es:text-sm es:text-surface-700 es:inset-ring es:inset-ring-surface-100 es:icon:size-6 es:icon:text-surface-500'>
				{icon}
				<span className='es:line-clamp-1'>{truncateMiddle(url, 34)}</span>
			</div>

			{Boolean(children) && <div className='es-button-group-h es:flex es:items-center-safe es:gap-0.75'>{children}</div>}
		</div>
	);
};

/** Preview an image with SmartImage and render its actions. */
const ImageShell = ({ url, children, className, noUrlContent, hidden }: Prettify<ImageShellProps>) => {
	if (hidden) {
		return null;
	}

	if (!url) {
		return renderEmptyShell(noUrlContent);
	}

	return (
		<SmartImage
			src={url}
			alt=''
			className={({ hasAnalysed, isTransparent, transparencyInfo, isDark, hasError }) =>
				clsx(
					hasAnalysed && isTransparent && url && 'es:p-4',
					hasAnalysed && isTransparent && isDark && 'es:mx-auto es:object-contain',
					hasAnalysed && isTransparent && !isDark && 'es:mx-auto es:object-contain',
					hasAnalysed && isTransparent && (transparencyInfo?.left || transparencyInfo?.right) && 'es:w-full!',
					hasAnalysed && isTransparent && (transparencyInfo?.top || transparencyInfo?.bottom) && 'es:h-full!',
					hasAnalysed && !isTransparent && 'es:aspect-3-2 es:w-full! es:object-cover',
					hasAnalysed && 'es:h-fill! es:grow es:rounded-xl',
					hasError && 'es:rounded-xl',
				)
			}
		>
			{({ image, dominantColors, isDark, hasAnalysed, isTransparent, hasError, errorBadge }) => {
				const dominantDisplayColor = dominantColors?.find((color) => (color.saturation ?? 0) > 0.25) || dominantColors?.[0];

				return (
					<div
						className={clsx(
							'es:relative es:isolate es:grid es:aspect-3-2 es:grid-cols-1 es:flex-col es:justify-between es:gap-y-2 es:overflow-clip es:rounded-2xl es:border es:transition',
							!hasError && hasAnalysed ? 'es:border-secondary-200' : 'es:border-secondary-200/0',
							!hasError && hasAnalysed && !isTransparent && 'es:group es:grid-rows-1',
							((hasAnalysed && isTransparent) || hasError) && 'es:h-fit es:grid-rows-[minmax(0,1fr)_auto] es:p-2',
							!hasError && !hasAnalysed && 'es:shimmer-dark es:bg-surface-100',
							hasError && 'es:border-surface-100 es:bg-surface-50',
							className,
						)}
						style={
							!hasError && hasAnalysed && isTransparent
								? {
										backgroundColor: `color-mix(in srgb, ${dominantDisplayColor?.color || '#ffffff'} ${dominantDisplayColor?.isDark ? 5 : 25}%, ${dominantDisplayColor?.isDark ? '#ffffff' : '#000000'})`,
									}
								: {}
						}
					>
						{!hasError ? image : null}

						{hasError ? errorBadge : null}

						{children ? (
							<div
								className={clsx(
									'es:flex es:items-center-safe es:gap-0.75',
									'es-button-group-h',
									!hasError &&
										!isTransparent &&
										'es:absolute es:inset-x-2 es:bottom-2 es:translate-y-[125%] es:transition-transform es:ease-spring-smooth es:group-hover:translate-y-0 es:has-focus-visible:translate-y-0 es:has-aria-expanded:translate-y-0',
								)}
							>
								{isRenderFunction(children) ? children({ dominantColors, isDark, isTransparent, hasError }) : children}
							</div>
						) : null}
					</div>
				);
			}}
		</SmartImage>
	);
};

const LegacyFilePickerShell = ({ type = 'file', children, url, className, noUrlContent, hidden, ...fileProps }: Prettify<FilePickerShellProps>) => {
	const sharedProps = { url, className, noUrlContent, hidden };

	if (type === 'image') {
		return <ImageShell {...sharedProps}>{children}</ImageShell>;
	}

	return (
		<FileShell
			{...sharedProps}
			{...fileProps}
		>
			{isRenderFunction(children) ? undefined : children}
		</FileShell>
	);
};

/** A shell for file or image previews. Prefer `.File` or `.Image` for variant-specific props. */
export const FilePickerShell = Object.assign(LegacyFilePickerShell, { File: FileShell, Image: ImageShell });
