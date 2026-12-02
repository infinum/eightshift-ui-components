import { useState } from 'react';
import { clsx } from 'clsx';
import {
	Button,
	ColorPicker,
	ColorSwatch,
	EmptyState,
	FilePickerShell,
	FilePlaceholder,
	GradientEditor,
	HStack,
	ImagePlaceholder,
	Input,
	Popover,
	SmartImage,
	SolidColorPicker,
	VStack,
} from '../lib';
import { color, eyedropper, file, gradient, Icon, iconGeneric, imageLazyLoad, info, solidCircleFilled, upload } from '../lib/icons';
import { iconLoaders } from '../lib/icons/generated-icon-loaders';
import type { DemoGroup } from './DemoGallery';

const palette = [
	{ name: 'Ink', slug: 'ink', color: '#172554' },
	{ name: 'Ocean', slug: 'ocean', color: '#075985' },
	{ name: 'Dune', slug: 'dune', color: '#fde68a' },
];
const coastline = 'linear-gradient(110deg, #172554 0%, #0e7490 100%)';
const mediaUrl = new URL('./assets/demo-coast.svg', import.meta.url).href;
const brokenImageUrl = 'data:image/png,invalid';
const icons = Object.keys(iconLoaders).sort((a, b) => a.localeCompare(b));

function PaletteExample() {
	const [tone, setTone] = useState<string | undefined>('ocean');
	return (
		<VStack>
			<ColorPicker
				label='Cover background'
				type='fillColor'
				colors={palette}
				value={tone}
				onChange={setTone}
				showColorCode
				clearable
			/>
			<div
				className='es:rounded-12 es:p-20'
				style={{ backgroundColor: palette.find(({ slug }) => slug === tone)?.color, color: tone && tone !== 'dune' ? '#fff' : '#172554' }}
			>
				Coastal field notes
			</div>
		</VStack>
	);
}

function SolidExample() {
	const [tint, setTint] = useState<string | undefined>('#07598580');
	return (
		<VStack>
			<p>Set the tint and opacity of the cover caption.</p>
			<SolidColorPicker
				value={tint}
				onChange={setTint}
				allowTransparency
				aria-label='Caption tint'
			/>
			<div
				className='es:rounded-12 es:p-20'
				style={{ backgroundColor: tint }}
			>
				The coast at dusk
			</div>
		</VStack>
	);
}

function GradientExample() {
	const [background, setBackground] = useState(coastline);
	return (
		<VStack>
			<div
				className='es:rounded-12 es:p-24 es:text-white'
				style={{ background }}
			>
				Ocean conservation report
			</div>
			<GradientEditor
				value={background}
				onChange={setBackground}
			/>
		</VStack>
	);
}

function SwatchExample() {
	return (
		<HStack>
			{palette.map(({ name, slug, color }) => (
				<VStack key={slug}>
					<ColorSwatch
						color={color}
						colorName={name}
					/>
					<span>{name}</span>
				</VStack>
			))}
			<VStack>
				<ColorSwatch
					gradient={coastline}
					colorName='Coastline gradient'
				/>
				<span>Coastline</span>
			</VStack>
		</HStack>
	);
}

function PlaceholderExample() {
	const [featured, setFeatured] = useState(false);
	const [hasGalleryImage, setHasGalleryImage] = useState(false);
	return (
		<VStack>
			<h4>Featured image</h4>
			<ImagePlaceholder
				url={featured ? mediaUrl : undefined}
				alt='Illustrated coastline'
			/>
			<Button onPress={() => setFeatured(!featured)}>{featured ? 'Clear featured image' : 'Choose sample image'}</Button>
			<h4>File placeholder variants</h4>
			{(['primary', 'secondary', 'outline'] as const).map((variant) => (
				<div
					key={variant}
					className='es:space-y-6'
				>
					<p className='es:text-sm es:capitalize'>{variant}</p>
					<FilePlaceholder
						variant={variant}
						fileName='editorial-guidelines.pdf'
						subtitle={variant === 'secondary' && 'PDF · 240 KB'}
					/>
				</div>
			))}
			<h4>Empty state variants</h4>
			<div className='es:grid es:gap-12 es:sm:grid-cols-2'>
				{(['primary', 'secondary', 'outline', 'ghost'] as const).map((variant) => (
					<div
						key={variant}
						className='es:space-y-6'
					>
						<p className='es:text-sm es:capitalize'>{variant}</p>
						<EmptyState
							variant={variant}
							icon={imageLazyLoad}
							label='No gallery items yet'
							subtitle='Add a featured image to start.'
							bordered
						/>
					</div>
				))}
			</div>
			<h4>Empty state with actions</h4>
			{!hasGalleryImage && (
				<EmptyState
					variant='primary'
					icon={imageLazyLoad}
					label='Your gallery is empty'
					subtitle='Add a sample image to preview the gallery.'
					actions={
						<Button
							type='primary'
							onPress={() => setHasGalleryImage(true)}
						>
							Add sample image
						</Button>
					}
					bordered
				/>
			)}
			{hasGalleryImage && (
				<VStack>
					<ImagePlaceholder
						url={mediaUrl}
						alt='Coastline gallery sample'
					/>
					<Button onPress={() => setHasGalleryImage(false)}>Remove sample image</Button>
				</VStack>
			)}
		</VStack>
	);
}

function FileShellExample() {
	const [hasFile, setHasFile] = useState(true);
	const [hasImage, setHasImage] = useState(true);
	return (
		<VStack>
			<h4>Downloadable report</h4>
			<FilePickerShell.File
				url={hasFile ? 'coastal-monitoring-report.pdf' : undefined}
				noUrlContent={
					<Button
						size='large'
						onPress={() => setHasFile(true)}
					>
						Attach sample report
					</Button>
				}
			>
				<Button
					size='large'
					onPress={() => setHasFile(false)}
				>
					Remove report
				</Button>
			</FilePickerShell.File>
			<h4>Cover artwork</h4>
			<FilePickerShell.Image
				url={hasImage ? mediaUrl : undefined}
				noUrlContent={
					<Button
						size='large'
						onPress={() => setHasImage(true)}
					>
						Add sample cover
					</Button>
				}
			>
				<Button
					size='large'
					onPress={() => setHasImage(false)}
				>
					Remove cover
				</Button>
			</FilePickerShell.Image>
		</VStack>
	);
}

function SmartImageExample() {
	const [missing, setMissing] = useState(false);
	return (
		<VStack>
			<Button onPress={() => setMissing(!missing)}>{missing ? 'Restore cover artwork' : 'Simulate a missing cover'}</Button>
			<SmartImage
				src={missing ? brokenImageUrl : mediaUrl}
				alt='Illustrated coastline'
				className='es:w-full es:rounded-12'
			>
				{({ image, dominantColors, hasError, errorBadge }) => (
					<VStack>
						{hasError ? errorBadge : image}
						{!hasError && dominantColors && (
							<HStack>
								{dominantColors.map(({ color }) => (
									<ColorSwatch
										key={color}
										color={color}
									/>
								))}
							</HStack>
						)}
					</VStack>
				)}
			</SmartImage>
		</VStack>
	);
}

const originalAssetBase = 'https://raw.githubusercontent.com/thi-ng/umbrella/develop/assets/';
const originalImageCases = [
	['Resize comparison · JPG', 'pixel/resize-bicubic.jpg'],
	['Normal map · JPG', 'examples/pixel-normal-map.jpg'],
	['Pixel sorting · PNG', 'examples/pixel-sorting.png'],
	['Poisson image · AVIF', 'examples/poisson-image.avif'],
	['Unbiased normals · PNG', 'examples/unbiased-normals.png'],
	['ASCII raymarch · JPG', 'examples/ascii-raymarch.jpg'],
	['Geometry · JPG', 'examples/geom-extra-hiccup.jpg'],
	['Bitmap font · GIF', 'examples/bitmap-font.gif'],
	['Ellipse proximity · PNG', 'examples/ellipse-proximity.png'],
	['Banner · SVG', 'banners/thing-rdom.svg'],
].map(([label, path]) => ({ label, src: `${originalAssetBase}${path}` }));

const mediaCasesClass = 'es:grid es:gap-16 es:sm:grid-cols-2';
const mediaCaseClass = 'es:min-w-0 es:space-y-8';

export function SmartImageLabExample() {
	return (
		<div className={mediaCasesClass}>
			{[...originalImageCases, { label: 'Empty source', src: '' }].map(({ label, src }) => (
				<figure
					key={label}
					className={mediaCaseClass}
				>
					<figcaption>{label}</figcaption>
					<SmartImage
						src={src}
						alt={label}
						className={({ isDark }) =>
							clsx(
								'es:w-full es:rounded-12 es:border es:bg-gray-200 es:p-16 es:outline-8 es:-outline-offset-10 es:outline-(--es-img-colorful-dominant-color,var(--es-img-dominant-color))',
								isDark ? 'es:border-gray-200' : 'es:border-gray-1200',
							)
						}
					/>
				</figure>
			))}
		</div>
	);
}

function ImageShellLabCase({ src }: { src: string }) {
	return (
		<FilePickerShell.Image
			url={src}
			noUrlContent={<Button size='large'>Upload</Button>}
		>
			{({ isDark, dominantColors, isTransparent, hasError }) => {
				const tone = isDark ? 'light' : 'dark';
				const MediaButton = isTransparent || hasError ? Button : Button.Glass;
				const mediaButtonProps = isTransparent || hasError ? {} : ({ tone } as const);
				const swatches = [
					{ color: isDark ? '#000' : '#fff', isDark, label: isDark ? 'dark' : 'light' },
					...(dominantColors ?? []).map((swatch) => ({ ...swatch, label: swatch.color })),
				];

				return (
					<>
						<MediaButton
							size='large'
							className='es:grow'
							{...mediaButtonProps}
						>
							Replace
						</MediaButton>
						<MediaButton
							size='large'
							className='es:grow'
							{...mediaButtonProps}
						>
							Remove
						</MediaButton>
						<Popover.WithTrigger
							trigger={
								<MediaButton
									size='large'
									{...mediaButtonProps}
									icon={info}
									aria-label='Image color analysis'
								/>
							}
							hidden={hasError}
						>
							<ul className='es:flex es:max-w-240 es:flex-wrap es:gap-8 es:p-8'>
								{swatches.map((swatch) => (
									<li
										key={swatch.label}
										className={clsx(
											'es:rounded-4 es:border es:border-dotted es:border-gray-400 es:px-4 es:py-2 es:font-mono es:text-xs',
											swatch.isDark ? 'es:text-white' : 'es:text-black',
										)}
										style={{ backgroundColor: swatch.color }}
									>
										{swatch.label}
									</li>
								))}
							</ul>
						</Popover.WithTrigger>
					</>
				);
			}}
		</FilePickerShell.Image>
	);
}

export function FilePickerShellLabExample() {
	const cases = [
		{ label: 'Broken image', src: brokenImageUrl },
		{ label: 'Photo · JPG', src: 'https://picsum.photos/600/400.jpg' },
		{ label: 'Transparent logo · PNG', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Wikimedia_Commons_logo_white.png/500px-Wikimedia_Commons_logo_white.png' },
		...originalImageCases,
	];

	return (
		<div className={mediaCasesClass}>
			<div className={mediaCaseClass}>
				<h5>Attached file</h5>
				<FilePickerShell.File url='myfile.json'>
					<Button
						size='large'
						className='es:grow'
					>
						Replace
					</Button>
					<Button
						size='large'
						className='es:grow'
					>
						Remove
					</Button>
				</FilePickerShell.File>
			</div>
			<div className={mediaCaseClass}>
				<h5>Empty file shell</h5>
				<FilePickerShell.File
					noUrlContent={
						<Button
							size='large'
							icon={upload}
						>
							Upload
						</Button>
					}
				/>
			</div>
			{cases.map(({ label, src }) => (
				<div
					key={label}
					className={mediaCaseClass}
				>
					<h5>{label}</h5>
					<ImageShellLabCase src={src} />
				</div>
			))}
		</div>
	);
}

function IconExample() {
	const [query, setQuery] = useState('');
	const matched = icons.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
	return (
		<VStack>
			<Input.Search
				label='Find a toolbar icon'
				placeholder='Try arrow, media, or align'
				value={query}
				onChange={setQuery}
			/>
			<p role='status'>{matched.length} icons</p>
			<div className='es:grid es:w-full es:grid-cols-1 es:gap-8 es:sm:grid-cols-2 es:lg:grid-cols-3'>
				{matched.map((name) => (
					<div
						key={name}
						className='es:flex es:min-w-0 es:items-center es:gap-8 es:rounded-8 es:bg-gray-100 es:p-8'
					>
						<Icon icon={name} />
						<code className='es:text-xs es:break-all'>{name}</code>
					</div>
				))}
			</div>
		</VStack>
	);
}

export const visualGroups: [DemoGroup, DemoGroup, DemoGroup] = [
	{
		id: 'colors',
		title: 'Color',
		description: 'Brand palettes and cover styling.',
		examples: [
			{ id: 'color-picker', title: 'ColorPicker · Brand palette', icon: eyedropper, content: <PaletteExample /> },
			{ id: 'solid-color-pick', title: 'SolidColorPicker · Caption tint', icon: solidCircleFilled, content: <SolidExample /> },
			{ id: 'gradient-editor', title: 'GradientEditor · Report cover', icon: gradient, content: <GradientExample /> },
			{ id: 'color-swatch', title: 'ColorSwatch · Brand tokens', icon: color, content: <SwatchExample /> },
		],
	},
	{
		id: 'media',
		title: 'Media',
		description: 'Editor empty states, attachments, and image previews.',
		examples: [
			{ id: 'placeholder', title: 'Placeholders · Article assets', icon: file, content: <PlaceholderExample /> },
			{ id: 'file-picker-shell', title: 'FilePickerShell · Report assets', icon: file, content: <FileShellExample /> },
			{ id: 'smart-img', title: 'SmartImage · Cover preview', icon: imageLazyLoad, content: <SmartImageExample /> },
		],
	},
	{
		id: 'icons',
		title: 'Icons',
		description: 'Find icons for editor toolbars and settings.',
		examples: [{ id: 'icons', title: 'Icon · Toolbar catalog', icon: iconGeneric, wide: true, content: <IconExample /> }],
	},
];
