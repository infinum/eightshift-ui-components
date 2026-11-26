import { useState } from 'react';
import {
	Button,
	ColorPicker,
	ColorSwatch,
	FilePickerShell,
	FilePlaceholder,
	GradientEditor,
	HStack,
	ImagePlaceholder,
	Input,
	MediaPlaceholder,
	SmartImage,
	SolidColorPicker,
	VStack,
} from '../lib';
import { color, eyedropper, file, gradient, Icon, iconGeneric, imageLazyLoad, solidCircleFilled } from '../lib/icons';
import { iconLoaders } from '../lib/icons/generated-icon-loaders';
import type { DemoGroup } from './DemoGallery';

const palette = [
	{ name: 'Ink', slug: 'ink', color: '#172554' },
	{ name: 'Ocean', slug: 'ocean', color: '#075985' },
	{ name: 'Dune', slug: 'dune', color: '#fde68a' },
];
const coastline = 'linear-gradient(110deg, #172554 0%, #0e7490 100%)';
const mediaUrl = new URL('./assets/demo-coast.svg', import.meta.url).href;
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
				className='es:rounded-xl es:p-5'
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
				className='es:rounded-xl es:p-5'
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
				className='es:rounded-xl es:p-6 es:text-white'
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
	return (
		<VStack>
			<h4>Featured image</h4>
			<ImagePlaceholder
				url={featured ? mediaUrl : undefined}
				alt='Illustrated coastline'
			/>
			<Button onPress={() => setFeatured(!featured)}>{featured ? 'Clear featured image' : 'Choose sample image'}</Button>
			<FilePlaceholder fileName='editorial-guidelines.pdf' />
			<MediaPlaceholder
				size='fullWidth'
				helpText='No gallery items yet. Add a featured image to start.'
			/>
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
				noUrlContent={<Button onPress={() => setHasFile(true)}>Attach sample report</Button>}
			>
				<Button onPress={() => setHasFile(false)}>Remove report</Button>
			</FilePickerShell.File>
			<h4>Cover artwork</h4>
			<FilePickerShell.Image
				url={hasImage ? mediaUrl : undefined}
				noUrlContent={<Button onPress={() => setHasImage(true)}>Add sample cover</Button>}
			>
				<Button onPress={() => setHasImage(false)}>Remove cover</Button>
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
				src={missing ? new URL('./missing-cover.svg', mediaUrl).href : mediaUrl}
				alt='Illustrated coastline'
				className='es:w-full es:rounded-xl'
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
			<div className='es:grid es:w-full es:grid-cols-1 es:gap-2 es:sm:grid-cols-2 es:lg:grid-cols-3'>
				{matched.map((name) => (
					<div
						key={name}
						className='es:flex es:min-w-0 es:items-center es:gap-2 es:rounded-lg es:bg-secondary-50 es:p-2'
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
