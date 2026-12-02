import { useState, type ComponentProps } from 'react';
import { Button, Checkbox, Input, OptionPicker, Slider, Switch, Toggle, VStack } from '../lib';
import {
	buttonOutline,
	checkSquare,
	dropdown,
	inputField,
	link,
	listUnordered,
	loopMode,
	multiple,
	num2CircleAlt,
	position3x3CenterCenter,
	slider,
	toggleOnAlt,
} from '../lib/icons';
import { isString } from '../lib/utilities/es-dash';
import type { DemoGroup } from './DemoGallery';

const sitePages = [
	{ label: 'About the studio', value: '/about/', metadata: { subtype: 'page' } },
	{ label: 'Contact our team', value: '/contact/', metadata: { subtype: 'page' } },
	{ label: 'Annual impact report', value: '/journal/impact-report/', metadata: { subtype: 'post' } },
];

function matchFixture<Item extends { label: string; value: string }>(items: Item[], query = '') {
	const term = query.trim().toLowerCase();
	return items.filter(({ label, value }) => `${label} ${value}`.toLowerCase().includes(term));
}

async function searchFixture<Item extends { label: string; value: string }>(items: Item[], query?: string, signal?: AbortSignal) {
	await new Promise<void>((resolve) => setTimeout(resolve, 300));
	signal?.throwIfAborted();
	return matchFixture(items, query);
}

function DateTimeExample() {
	return (
		<VStack>
			<Input.DatePicker
				label='Publish date'
				help='Choose a date or enter it with the keyboard.'
			/>
			<Input.DateRangePicker label='Campaign dates' />
			<Input.DateField
				label='Review deadline'
				inline
			/>
			<Input.TimeField
				label='Publish time'
				hourCycle={24}
				inline
			/>
		</VStack>
	);
}

function TextFieldsExample() {
	const [title, setTitle] = useState('Studio journal');
	const [excerpt, setExcerpt] = useState('Notes on design, accessibility, and the work behind our projects.');
	const [search, setSearch] = useState('');
	const matchingPages = matchFixture(sitePages, search);

	return (
		<VStack>
			<Input.Text
				label='Page title'
				value={title}
				onChange={setTitle}
				isRequired
			/>
			<Input.TextArea
				label='Excerpt'
				value={excerpt}
				onChange={setExcerpt}
				rows={3}
				maxLength={160}
				help={`${excerpt.length} of 160 characters. Shown in post listings.`}
			/>
			<Input.Search
				label='Filter featured pages'
				value={search}
				onChange={setSearch}
				placeholder='Search by title or path'
			/>
			<p role='status'>{matchingPages.length} matching pages</p>
			{matchingPages.length > 0 && (
				<ul>
					{matchingPages.map((page) => (
						<li key={page.value}>{page.label}</li>
					))}
				</ul>
			)}
		</VStack>
	);
}

function NumberFieldsExample() {
	const [postsPerPage, setPostsPerPage] = useState(6);
	const [gap, setGap] = useState(24);

	return (
		<VStack>
			<Input.Number
				label='Posts per page'
				value={postsPerPage}
				onChange={setPostsPerPage}
				min={1}
				max={24}
				help='Limits the number of cards in the Query Loop.'
			/>
			<Input.Number
				label='Card gap'
				value={gap}
				onChange={setGap}
				max={96}
				step={4}
				suffix='px'
				size='small'
				inline
				noScrollToChange
			/>
			<Button
				type='ghost'
				disabled={gap === 24}
				onPress={() => setGap(24)}
			>
				Reset card gap
			</Button>
		</VStack>
	);
}

const findPages = (query: string, signal?: AbortSignal) => searchFixture(sitePages, query, signal);

type LinkValue = Parameters<NonNullable<ComponentProps<typeof Input.Link>['onChange']>>[0];

function LinkFieldsExample() {
	const [destination, setDestination] = useState<LinkValue>({ url: '', isAnchor: false });
	const [skipLink, setSkipLink] = useState<LinkValue>({ url: '#details', isAnchor: true });

	return (
		<VStack>
			<Input.Link
				label='Button destination'
				url={destination.url}
				onChange={setDestination}
				fetchSuggestions={findPages}
				showSuggestionsWhenEmpty
				help='Search for a page or paste a URL. Press Down Arrow to browse pages.'
			/>
			<Input.Link
				label='Jump link'
				url={skipLink.url}
				onChange={setSkipLink}
				help='Enter a fragment such as #details to jump to a section on this page.'
				size='small'
			/>
		</VStack>
	);
}

function ToggleFieldsExample() {
	const [showDate, setShowDate] = useState(true);
	const [showAuthor, setShowAuthor] = useState(false);
	const [showAvatar, setShowAvatar] = useState(true);

	return (
		<VStack>
			<Toggle
				label='Show publication date'
				subtitle='Display the date on each post card.'
				checked={showDate}
				onChange={setShowDate}
			/>
			<Toggle
				label='Show author'
				subtitle='Display the byline on each post card.'
				checked={showAuthor}
				onChange={setShowAuthor}
			/>
			<Switch
				checked={showAvatar}
				onChange={setShowAvatar}
				disabled={!showAuthor}
				size='small'
			>
				Show avatar alongside the byline
			</Switch>
		</VStack>
	);
}

const metadataFields = [
	{ label: 'Author', value: 'author', subtitle: 'Show the post byline.' },
	{ label: 'Published date', value: 'published', subtitle: 'Show when the post went live.' },
	{ label: 'Reading time', value: 'reading-time', subtitle: 'Show an estimated reading time.' },
];

function CheckboxFieldsExample() {
	const [visibleFields, setVisibleFields] = useState(['author']);
	const allVisible = visibleFields.length === metadataFields.length;

	return (
		<VStack>
			<Checkbox
				label='Show all metadata'
				checked={allVisible}
				indeterminate={visibleFields.length > 0 && !allVisible}
				onChange={(checked) => setVisibleFields(checked ? metadataFields.map(({ value }) => value) : [])}
			/>
			<OptionPicker.Checkboxes
				label='Post card metadata'
				options={metadataFields}
				value={visibleFields}
				onChange={setVisibleFields}
			/>
		</VStack>
	);
}

function SliderFieldsExample() {
	const [opacity, setOpacity] = useState<number | number[]>(50);
	const [readingTime, setReadingTime] = useState<number | number[]>([5, 20]);
	const [temperature, setTemperature] = useState<number | number[]>([18, 24]);
	const [balance, setBalance] = useState<number | number[]>(-2);

	return (
		<VStack>
			<Slider
				label='Cover overlay opacity'
				value={opacity}
				onChange={setOpacity}
				step={25}
				markers={{ 0: 'Clear', 50: 'Half', 100: 'Solid' }}
				inputField
			/>
			<Slider
				label='Reading time filter'
				help='Show posts within the selected range, in minutes.'
				value={readingTime}
				onChange={setReadingTime}
				min={0}
				max={30}
				step={5}
				markers='dots'
				thumbLabels={['Minimum reading time', 'Maximum reading time']}
				tooltipContent={(value) => `${value} min`}
			/>
			<Slider
				label='Audio balance'
				help='The fill starts at center and follows the thumb to either side.'
				value={balance}
				onChange={setBalance}
				min={-5}
				max={5}
				startPoint={0}
				markers={{ '-5': 'Left', 0: 'Center', 5: 'Right' }}
			/>
			<Slider
				label='Thermostat range'
				value={temperature}
				onChange={setTemperature}
				min={10}
				max={30}
				vertical
				markers={{ 10: '10 °C', 20: '20 °C', 30: '30 °C' }}
				thumbLabels={['Minimum temperature', 'Maximum temperature']}
				tooltipContent={(value) => `${value} °C`}
			/>
			<Slider
				label='Locked playback volume'
				help='Volume is fixed in this playback preset.'
				value={65}
				onChange={() => {}}
				disabled
			/>
		</VStack>
	);
}

function ButtonPickerExample() {
	const [width, setWidth] = useState('wide');

	return (
		<OptionPicker.Buttons
			label='Content width'
			help='Choose how far the feature section can stretch.'
			value={width}
			onChange={(value) => setWidth(String(value))}
			options={[
				{ label: 'Content', value: 'content', tooltip: 'Match the text column' },
				{ label: 'Wide', value: 'wide', tooltip: 'Extend past the text column' },
				{ label: 'Full', value: 'full', tooltip: 'Extend to both edges of the page' },
			]}
		/>
	);
}

const radioPickerExamples = [
	{
		Picker: OptionPicker.Radios,
		label: 'Post source · Horizontal radios',
		vertical: false,
		options: [
			{ label: 'Latest posts', value: 'latest' },
			{ label: 'Curated posts', value: 'curated' },
		],
	},
	{
		Picker: OptionPicker.Radios,
		label: 'Post order · Vertical radios',
		vertical: true,
		options: [
			{ label: 'Newest first', value: 'newest', subtitle: 'Put recent posts at the top.' },
			{ label: 'Oldest first', value: 'oldest', subtitle: 'Read posts in publication order.' },
		],
	},
	{
		Picker: OptionPicker.Segmented,
		label: 'Post layout · Horizontal cards',
		vertical: false,
		options: [
			{ label: 'Grid', value: 'grid', subtitle: 'Show posts in cards.' },
			{ label: 'List', value: 'list', subtitle: 'Show posts in rows.' },
		],
	},
	{
		Picker: OptionPicker.Segmented,
		label: 'Post summary · Vertical cards',
		vertical: true,
		options: [
			{ label: 'Excerpt', value: 'excerpt', subtitle: 'Show a short preview of each post.' },
			{ label: 'Title only', value: 'title', subtitle: 'Keep the layout compact.' },
		],
	},
] as const;

function RadioPickerExample({ Picker, label, vertical, options }: (typeof radioPickerExamples)[number]) {
	const [value, setValue] = useState<string>(options[0].value);

	return (
		<Picker
			label={label}
			wrapperProps={{ 'aria-label': label }}
			vertical={vertical}
			value={value}
			onChange={(next) => setValue(String(next))}
			options={[...options]}
		/>
	);
}

function RadioPickersExample() {
	return (
		<VStack>
			{radioPickerExamples.map((example) => (
				<RadioPickerExample
					key={example.label}
					{...example}
				/>
			))}
		</VStack>
	);
}

type Alignment = ComponentProps<typeof OptionPicker.Alignment>['value'];
const contentPositions: Alignment[] = ['top left', 'top center', 'top right', 'center left', 'center center', 'center right', 'bottom left', 'bottom center', 'bottom right'];
const badgePositions: Alignment[] = ['top left', 'top right', 'bottom left', 'bottom right'];

function AlignmentPickerExample() {
	const [contentPosition, setContentPosition] = useState<Alignment>('center center');
	const [badgePosition, setBadgePosition] = useState<Alignment>('top right');
	const [focalPoint, setFocalPoint] = useState({ x: 50, y: 50 });

	return (
		<VStack>
			<OptionPicker.Alignment
				label='Cover text'
				value={contentPosition}
				onChange={(value) => setContentPosition(contentPositions.find((position) => position === value) ?? 'center center')}
			/>
			<OptionPicker.Alignment
				label='Featured badge'
				size='2x2'
				value={badgePosition}
				onChange={(value) => setBadgePosition(badgePositions.find((position) => position === value) ?? 'top right')}
			/>
			<OptionPicker.Point
				label='Image focal point'
				aria-label='Image focal point'
				value={focalPoint}
				onChange={setFocalPoint}
			/>
			<p>
				Cover text: {contentPosition}. Featured badge: {badgePosition}. Focal point: {focalPoint.x}, {focalPoint.y}.
			</p>
		</VStack>
	);
}

const templateOptions = [
	{ label: 'Default page', value: 'default', group: 'theme', subtitle: 'Includes the site header and footer.' },
	{ label: 'Full width', value: 'full-width', group: 'theme', subtitle: 'No sidebar or content width limit.' },
	{ label: 'Campaign landing page', value: 'campaign', group: 'custom', subtitle: 'A custom template without the main navigation.' },
];

function SingleSelectExample() {
	const [template, setTemplate] = useState<string | null>('default');

	return (
		<OptionPicker.Select
			label='Page template'
			options={templateOptions}
			groupKey='group'
			groupValueMapping={{ theme: { label: 'Theme templates' }, custom: { label: 'Custom templates' } }}
			value={template}
			onChange={(next) => setTemplate(isString(next) ? next : null)}
			simpleValue
			searchable
			clearable
			placeholder='Use the theme default'
		/>
	);
}

const topicOptions = [
	{ label: 'Accessibility', value: 'accessibility' },
	{ label: 'Interaction design', value: 'interaction-design' },
	{ label: 'Editorial', value: 'editorial' },
	{ label: 'Release notes', value: 'release-notes' },
];

function MultiSelectExample() {
	const [topics, setTopics] = useState<string[]>(topicOptions.slice(0, 2).map(({ value }) => value));

	return (
		<OptionPicker.MultiSelect
			label='Featured topics'
			help='Drag selected topics to set their order in the filter bar.'
			options={topicOptions}
			value={topics}
			onChange={(next) => setTopics(Array.isArray(next) ? next.filter(isString) : [])}
			simpleValue
			searchable
			clearable
		/>
	);
}

const contributors = [
	{ label: 'Jules Rivera', value: 'jules-rivera', subtitle: 'Managing editor', team: 'Editorial' },
	{ label: 'Samira Nguyen', value: 'samira-nguyen', subtitle: 'Staff writer', team: 'Editorial' },
	{ label: 'Avery Patel', value: 'avery-patel', subtitle: 'Accessibility specialist', team: 'Design' },
	{ label: 'Morgan Lewis', value: 'morgan-lewis', subtitle: 'Art director', team: 'Design' },
];

const searchContributors = (query: string | undefined, signal: AbortSignal) => searchFixture(contributors, query, signal);

function AsyncSelectExample() {
	const [owner, setOwner] = useState<ComponentProps<typeof OptionPicker.SelectAsync>['value']>(null);

	return (
		<OptionPicker.SelectAsync
			label='Editorial owner'
			help='Search the demo directory by name. Clear the field to leave the draft unassigned.'
			placeholder='Choose an owner'
			value={owner}
			onChange={setOwner}
			fetchFunction={searchContributors}
			clearable
		/>
	);
}

function AsyncMultiSelectExample() {
	const [reviewers, setReviewers] = useState<ComponentProps<typeof OptionPicker.MultiSelectAsync>['value']>([]);

	return (
		<OptionPicker.MultiSelectAsync
			label='Reviewers'
			help='Search the demo directory and add reviewers from either team.'
			placeholder='Add reviewers'
			value={reviewers}
			onChange={setReviewers}
			fetchFunction={searchContributors}
			groupKey='team'
			clearable
			noReorder
		/>
	);
}

export const fieldGroups: [DemoGroup, DemoGroup] = [
	{
		id: 'fields',
		title: 'Inputs',
		description: 'Edit content and block settings with text fields, toggles, and sliders.',
		examples: [
			{ id: 'input', title: 'Text, search & multiline', icon: inputField, content: <TextFieldsExample /> },
			{ id: 'date-time', title: 'Date & time', icon: inputField, content: <DateTimeExample /> },
			{ id: 'num-pick', title: 'Input.Number', icon: num2CircleAlt, content: <NumberFieldsExample /> },
			{ id: 'link-input', title: 'Input.Link', icon: link, content: <LinkFieldsExample /> },
			{ id: 'toggle', title: 'Toggle & Switch', icon: toggleOnAlt, content: <ToggleFieldsExample /> },
			{ id: 'checbox', title: 'Checkbox & checkbox picker', icon: checkSquare, content: <CheckboxFieldsExample /> },
			{ id: 'slider', title: 'Slider', icon: slider, content: <SliderFieldsExample /> },
		],
	},
	{
		id: 'choices',
		title: 'Option pickers',
		description: 'Configure layouts and choose content or collaborators from local options.',
		examples: [
			{ id: 'button-options', title: 'OptionPicker.Buttons', icon: buttonOutline, content: <ButtonPickerExample /> },
			{ id: 'radio', title: 'Radio & segmented controls', icon: listUnordered, content: <RadioPickersExample /> },
			{ id: 'matrix-align', title: 'Alignment picker', icon: position3x3CenterCenter, content: <AlignmentPickerExample /> },
			{ id: 'select', title: 'Single select', icon: dropdown, content: <SingleSelectExample /> },
			{ id: 'multi-select', title: 'Multiple select', icon: multiple, content: <MultiSelectExample /> },
			{ id: 'async-select', title: 'Async single select', icon: loopMode, content: <AsyncSelectExample /> },
			{ id: 'async-multi-select', title: 'Async multiple select', icon: loopMode, content: <AsyncMultiSelectExample /> },
		],
	},
];
