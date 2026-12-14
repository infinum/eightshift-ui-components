import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import {
	AnimatedVisibility,
	BaseControl,
	Button,
	Checkbox,
	ColumnConfigSlider,
	ControlGroup,
	Disclosure,
	DisclosureGroup,
	HStack,
	Input,
	IntroCard,
	MiniResponsive,
	OptionPicker,
	PageHeader,
	Panel,
	Responsive,
	ResponsivePreview,
	Spacer,
	Tab,
	TabList,
	TabPanel,
	Tabs,
	Toggle,
	ToggleButton,
	VStack,
} from '../lib';
import {
	animationGeneric,
	columnGuttersLr,
	dropdownClose,
	fieldLabel,
	group,
	inputField,
	layoutAlt,
	listUnordered,
	newTab,
	options,
	previewResponsive,
	responsive,
	search,
	textAlignLeft,
	verticalSpacing,
} from '../lib/icons';
import { isString } from '../lib/utilities/es-dash';
import type { DemoGroup } from './DemoGallery';

const muted = 'es:text-sm es:text-gray-1100';
const frame = 'es:min-w-0 es:rounded-12 es:border es:border-gray-300 es:bg-gray-100 es:p-16';
const previewHeading = 'es:text-xl es:font-medium es:text-gray-1600';

function BlockPreview({ label, children }: { label: string; children: ReactNode }) {
	return (
		<section
			aria-label={label}
			className={`${frame} es:space-y-8`}
		>
			<p className='es:text-xs es:font-medium es:text-gray-1100'>{label}</p>
			{children}
		</section>
	);
}

function ContainerFieldsExample({ layout, label, showDetails }: { layout: 'stacked' | 'inline' | 'mixed'; label: string; showDetails: boolean }) {
	const [title, setTitle] = useState('Library events');
	const [description, setDescription] = useState('Upcoming workshops and book clubs.');
	const [sortOrder, setSortOrder] = useState<string | null>('date');
	const inline = layout !== 'stacked';
	const inlineDescription = layout === 'inline';

	return (
		<ControlGroup label={label}>
			<ControlGroup.Item variant='secondary'>
				<Input.Text
					label='Title'
					icon={showDetails && inputField}
					subtitle={showDetails && 'Heading above the event list.'}
					value={title}
					onChange={setTitle}
					inline={inline}
				/>
			</ControlGroup.Item>
			<ControlGroup.Item variant='secondary'>
				<Input.TextArea
					label='Description'
					icon={showDetails && textAlignLeft}
					subtitle={showDetails && 'A short summary for visitors.'}
					value={description}
					onChange={setDescription}
					rows={3}
					inline={inlineDescription}
				/>
			</ControlGroup.Item>
			<ControlGroup.Item variant='secondary'>
				<OptionPicker.Select
					label='Sort order'
					icon={showDetails ? listUnordered : undefined}
					subtitle={showDetails && 'Order of events in the list.'}
					value={sortOrder}
					onChange={(next) => setSortOrder(isString(next) ? next : null)}
					options={[
						{ value: 'date', label: 'Event date' },
						{ value: 'title', label: 'Title' },
					]}
					simpleValue
					inline={inline}
				/>
			</ControlGroup.Item>
		</ControlGroup>
	);
}

function StackExample() {
	const [wrap, setWrap] = useState(true);
	const [postType, setPostType] = useState<string | null>('case-study');
	const [excludedPost, setExcludedPost] = useState<string | null>(null);
	const [pageSize, setPageSize] = useState(6);
	const [pagination, setPagination] = useState<string | null>('load-more');
	const [showSector, setShowSector] = useState(true);
	const [showRegion, setShowRegion] = useState(false);
	const [linkLabel, setLinkLabel] = useState('');
	const [emptyMessage, setEmptyMessage] = useState('No matching posts.');
	const [category, setCategory] = useState('All events');
	const [showFieldDetails, setShowFieldDetails] = useState(false);
	return (
		<VStack>
			<Toggle
				label='Wrap filters on narrow screens'
				checked={wrap}
				onChange={setWrap}
			/>
			<ControlGroup label='Control group item variants'>
				<ControlGroup.Item variant='outline'>Outline</ControlGroup.Item>
				<ControlGroup.Item>Secondary (default)</ControlGroup.Item>
				<ControlGroup.Item variant='primary'>Primary</ControlGroup.Item>
				<ControlGroup.Item variant='raised'>Raised</ControlGroup.Item>
				<ControlGroup.Item variant='solid'>Solid</ControlGroup.Item>
			</ControlGroup>
			<Panel>
				<ControlGroup.Section
					label='Source'
					icon={listUnordered}
					subtitle='Content settings'
				>
					<OptionPicker.Select
						label='Post type'
						icon={group}
						inline
						simpleValue
						value={postType}
						onChange={(next) => setPostType(isString(next) ? next : null)}
						options={[
							{ value: 'case-study', label: 'Case study' },
							{ value: 'article', label: 'Article' },
						]}
					/>
					<OptionPicker.Select
						label='Exclude'
						icon={dropdownClose}
						subtitle='Not shown in the editor preview'
						simpleValue
						value={excludedPost}
						onChange={(next) => setExcludedPost(isString(next) ? next : null)}
						options={[
							{ value: 'launch', label: 'Product launch' },
							{ value: 'redesign', label: 'Site redesign' },
						]}
					/>
				</ControlGroup.Section>
				<ControlGroup.Section label='Display'>
					<Input.Number
						label='Items per page'
						icon={listUnordered}
						inline
						value={pageSize}
						onChange={setPageSize}
						min={1}
						max={24}
					/>
					<OptionPicker.Select
						label='Further content'
						icon={layoutAlt}
						inline
						simpleValue
						value={pagination}
						onChange={(next) => setPagination(isString(next) ? next : null)}
						options={[
							{ value: 'load-more', label: 'Load more' },
							{ value: 'pages', label: 'Page numbers' },
						]}
					/>
					<Toggle
						label='Wrap filters'
						icon={responsive}
						checked={wrap}
						onChange={setWrap}
					/>
				</ControlGroup.Section>
				<ControlGroup.Section label='Taxonomy filters'>
					<Checkbox
						label='Sector'
						icon={options}
						checked={showSector}
						onChange={setShowSector}
					/>
					<Checkbox
						label='Region'
						icon={previewResponsive}
						checked={showRegion}
						onChange={setShowRegion}
					/>
				</ControlGroup.Section>
				<ControlGroup.Section label='Dynamic content'>
					<Input.Text
						label='Learn more button label'
						icon={fieldLabel}
						value={linkLabel}
						onChange={setLinkLabel}
					/>
					<Input.Text
						label='Empty results message'
						icon={textAlignLeft}
						value={emptyMessage}
						onChange={setEmptyMessage}
					/>
				</ControlGroup.Section>
			</Panel>
			<Toggle
				label='Show field icons and subtitles'
				checked={showFieldDetails}
				onChange={setShowFieldDetails}
			/>
			<ContainerFieldsExample
				label='Stacked fields'
				layout='stacked'
				showDetails={showFieldDetails}
			/>
			<ContainerFieldsExample
				label='Inline fields'
				layout='inline'
				showDetails={showFieldDetails}
			/>
			<ContainerFieldsExample
				label='Mixed fields'
				layout='mixed'
				showDetails={showFieldDetails}
			/>
			<ControlGroup label='Events listing block'>
				<ControlGroup.Item variant='secondary'>
					<VStack>
						<p className={previewHeading}>What’s on at the library</p>
						<HStack
							noWrap={!wrap}
							className='es:w-full es:max-w-312 es:overflow-x-auto es:py-4'
						>
							{['All events', 'Workshops', 'Book clubs', 'Family events'].map((item) => (
								<ToggleButton
									key={item}
									selected={category === item}
									onChange={() => setCategory(item)}
								>
									{item}
								</ToggleButton>
							))}
						</HStack>
						<p
							className={muted}
							role='status'
						>
							Previewing: {category}
						</p>
					</VStack>
				</ControlGroup.Item>
			</ControlGroup>
		</VStack>
	);
}

function SpacerExample() {
	const [divider, setDivider] = useState(true);
	return (
		<VStack>
			<Toggle
				label='Show delivery divider'
				checked={divider}
				onChange={setDivider}
			/>
			<ControlGroup label='Order confirmation settings'>
				<ControlGroup.Item variant='secondary'>
					<p className='es:font-medium'>Sender: North Coast Books</p>
					<p className={muted}>Customers receive this email after checkout.</p>
				</ControlGroup.Item>
				<Spacer
					size='m'
					border={divider}
					label={divider ? 'Delivery' : undefined}
				/>
				<ControlGroup.Item variant='secondary'>
					<p className='es:font-medium'>Standard delivery</p>
					<p className={muted}>Orders ship within two working days.</p>
				</ControlGroup.Item>
			</ControlGroup>
		</VStack>
	);
}

function BaseControlExample() {
	const [days, setDays] = useState('3');
	const selectId = useId();
	return (
		<ControlGroup.Item
			variant='secondary'
			standalone
		>
			<BaseControl
				icon={fieldLabel}
				label={<label htmlFor={selectId}>Lead time</label>}
				subtitle='Pickup block settings'
				help={<span id={`${selectId}-help`}>The earliest pickup date shown to customers.</span>}
				action={
					<Button
						type='ghost'
						disabled={days === '3'}
						onPress={() => setDays('3')}
					>
						Reset
					</Button>
				}
				inline
			>
				<select
					id={selectId}
					aria-describedby={`${selectId}-help`}
					value={days}
					onChange={(event) => setDays(event.target.value)}
					className='es:rounded-6 es:border es:border-gray-400 es:bg-canvas es:p-8'
				>
					<option value='1'>1 day</option>
					<option value='3'>3 days</option>
					<option value='7'>7 days</option>
				</select>
			</BaseControl>
		</ControlGroup.Item>
	);
}

function PanelExample() {
	const [caption, setCaption] = useState('A self-guided walk along the harbour.');
	return (
		<Panel className={frame}>
			<p className='es:font-medium'>Feature card block</p>
			<BlockPreview label='Editor canvas'>
				<p className={previewHeading}>Harbour walking trail</p>
				<Input.Text
					aria-label='Feature card caption'
					value={caption}
					onChange={setCaption}
					placeholder='Write a caption…'
				/>
			</BlockPreview>
			<p className={muted}>Edit the caption where it appears in the card.</p>
		</Panel>
	);
}

function VisibilityExample() {
	const [show, setShow] = useState(false);
	return (
		<VStack>
			<Toggle
				label='Show closure notice'
				checked={show}
				onChange={setShow}
			/>
			<BlockPreview label='Pool hours block preview'>
				<p className={previewHeading}>Riverside Pool</p>
				<AnimatedVisibility
					visible={show}
					noInitial
					transition='slideFade'
				>
					<p className='es:rounded-8 es:bg-color-200 es:p-12 es:text-sm es:text-color-1600'>The outdoor pool is closed on Monday for maintenance.</p>
				</AnimatedVisibility>
				<p className={muted}>Regular hours: 7 am–8 pm.</p>
			</BlockPreview>
		</VStack>
	);
}

function ControlledDisclosureExample() {
	const [expanded, setExpanded] = useState<Set<string | number>>(() => new Set(['accessibility']));
	return (
		<VStack>
			<p className={muted}>Review the checks before publishing the event page.</p>
			<HStack>
				<Button
					onPress={() => setExpanded(new Set(['accessibility', 'publishing']))}
					disabled={expanded.size === 2}
				>
					Expand all checks
				</Button>
				<Button
					onPress={() => setExpanded(new Set())}
					disabled={expanded.size === 0}
				>
					Collapse all checks
				</Button>
			</HStack>
			<DisclosureGroup
				expandedKeys={expanded}
				onExpandedChange={setExpanded}
			>
				<Disclosure
					id='accessibility'
					label='Accessibility'
				>
					The event poster includes a text alternative. The date and venue also appear in the page copy.
				</Disclosure>
				<Disclosure
					id='publishing'
					label='Publishing'
				>
					The registration link has been checked. The page is scheduled for 9 am on Monday.
				</Disclosure>
			</DisclosureGroup>
			<p
				className={muted}
				role='status'
			>
				Open checks: {expanded.size} of 2
			</p>
		</VStack>
	);
}

function DisclosureExample() {
	return (
		<VStack>
			<Disclosure
				standalone
				label='Advanced block settings'
				subtitle='Team directory block'
			>
				<p className={muted}>
					This block uses the anchor <code>team-directory</code> so the page navigation can jump directly to it.
				</p>
			</Disclosure>
			<BlockPreview label='Visitor FAQ preview'>
				<DisclosureGroup
					allowsMultipleExpanded={false}
					defaultExpandedKeys={['tickets']}
				>
					<Disclosure
						id='tickets'
						label='Do I need a ticket?'
					>
						Entry to the exhibition is free. Book ahead if you are bringing a group of ten or more.
					</Disclosure>
					<Disclosure
						id='access'
						label='Is there step-free access?'
					>
						Use the east entrance for step-free access. The lift serves both exhibition floors.
					</Disclosure>
				</DisclosureGroup>
			</BlockPreview>
		</VStack>
	);
}

function TabsExample() {
	const [showVenue, setShowVenue] = useState(true);
	const variants = [
		[Tabs, 'Basic', { align: 'center' }],
		[Tabs.Segmented, 'Segmented'],
		[Tabs.Segmented, 'Segmented compact', { fullWidth: false }],
		[Tabs.Pill, 'Pill horizontal', { align: 'end' }],
		[Tabs.Pill, 'Pill vertical', { orientation: 'vertical', align: 'end' }],
		[Tabs.Sidebar, 'Sidebar'],
		[Tabs.IconSidebar, 'Icon sidebar'],
	] as const;
	return (
		<div className='es:space-y-24'>
			{variants.map(([Variant, name, variantProps]) => (
				<BlockPreview
					key={name}
					label={name}
				>
					<Variant {...variantProps}>
						<TabList aria-label={`${name} event card inspector`}>
							<Tab
								label='Content'
								icon={fieldLabel}
								subtitle='Event details'
							/>
							<Tab
								label='Display'
								icon={layoutAlt}
								subtitle='Card appearance'
							/>
							<Tab
								label='Registration'
								icon={options}
								disabled
							/>
						</TabList>
						<TabPanel>
							<BlockPreview label='Event card preview'>
								<p className={previewHeading}>Saturday printmaking workshop</p>
								<p className={muted}>Saturday, 10 am{showVenue && ' · Paper Mill Studio'}</p>
							</BlockPreview>
						</TabPanel>
						<TabPanel>
							<Toggle
								label='Show venue in the event card'
								checked={showVenue}
								onChange={setShowVenue}
							/>
							<p className={muted}>Switch back to Content to see the card.</p>
						</TabPanel>
						<TabPanel>Registration is managed by the ticket provider.</TabPanel>
					</Variant>
				</BlockPreview>
			))}
		</div>
	);
}

function SettingsExample() {
	const [draft, setDraft] = useState({ name: 'North Coast Journal', indexing: true });
	const [saved, setSaved] = useState(draft);
	const dirty = draft.name !== saved.name || draft.indexing !== saved.indexing;
	const valid = draft.name.trim().length > 0;
	return (
		<VStack>
			<PageHeader
				level={4}
				title='Journal settings'
				actions={
					<Button
						type='primary'
						disabled={!dirty || !valid}
						onPress={() => setSaved(draft)}
					>
						Save settings
					</Button>
				}
			/>
			<Tabs.Sidebar>
				<TabList aria-label='Journal settings sections'>
					<Tab label='General' />
					<Tab label='Search' />
				</TabList>
				<TabPanel>
					<IntroCard
						title='Site identity'
						subtitle='Set the name used in navigation and the browser title.'
					/>
					<ControlGroup label='Identity'>
						<ControlGroup.Item variant='secondary'>
							<Input.Text
								label='Site name'
								value={draft.name}
								onChange={(name) => setDraft({ ...draft, name })}
							/>
						</ControlGroup.Item>
					</ControlGroup>
				</TabPanel>
				<TabPanel>
					<IntroCard
						title='Search visibility'
						icon={search}
						subtitle='Choose whether search engines should index the journal.'
					/>
					<ControlGroup label='Indexing'>
						<ControlGroup.Item variant='secondary'>
							<Toggle
								label='Allow search indexing'
								checked={draft.indexing}
								onChange={(indexing) => setDraft({ ...draft, indexing })}
							/>
						</ControlGroup.Item>
					</ControlGroup>
				</TabPanel>
			</Tabs.Sidebar>
			<p
				role='status'
				className={muted}
			>
				{dirty ? 'Unsaved changes' : 'Settings are saved for this demo.'}
			</p>
		</VStack>
	);
}

const breakpointData = { mobile: 0, tablet: 640, desktop: 960 };
const breakpoints = Object.keys(breakpointData);
const galleryOptions = [
	{ value: '1', label: '1 column' },
	{ value: '2', label: '2 columns' },
	{ value: '3', label: '3 columns' },
];
type ResponsiveValue = NonNullable<ComponentProps<typeof Responsive>['value']>;
type ResponsiveControl = Parameters<ComponentProps<typeof Responsive>['children']>[0];

function getGalleryPicker({ breakpoint, handleChange, currentValue }: ResponsiveControl) {
	return {
		'aria-label': `Gallery columns: ${breakpoint === '_default' ? 'default' : breakpoint}`,
		options: galleryOptions,
		value: currentValue === undefined ? undefined : String(currentValue),
		onChange: (value: ComponentProps<typeof OptionPicker.Buttons>['value']) => handleChange(String(value)),
	};
}

function GalleryPreview({ value }: { value: ResponsiveValue }) {
	return (
		<BlockPreview label='Studio tour gallery preview'>
			<div className='es:grid es:gap-12 es:sm:grid-cols-3'>
				{(['mobile', 'tablet', 'desktop'] as const).map((device) => {
					const mobileFirst = (device === 'desktop' && value.desktop) || (device !== 'mobile' && value.tablet);
					const desktopFirst = (device === 'mobile' && value['max-tablet']) || (device !== 'desktop' && value['max-desktop']);
					const columns = Number((value['_desktopFirst'] ? desktopFirst : mobileFirst) || value['_default'] || '1');
					return (
						<div
							key={device}
							className='es:min-w-0 es:space-y-8'
						>
							<p className='es:text-sm es:font-medium es:capitalize'>
								{device} · {columns} {columns === 1 ? 'column' : 'columns'}
							</p>
							<ul
								className='es:grid es:gap-4'
								style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
							>
								{['Print shop', 'Kiln room', 'Gallery'].map((room) => (
									<li
										key={room}
										className='es:rounded-6 es:bg-color-200 es:px-8 es:py-12 es:text-xs es:wrap-break-word es:text-color-1600'
									>
										{room}
									</li>
								))}
							</ul>
						</div>
					);
				})}
			</div>
		</BlockPreview>
	);
}

function ResponsiveExample({ showMode = false }: { showMode?: boolean }) {
	const [value, setValue] = useState<ResponsiveValue>({ _default: '1', tablet: '2', desktop: '3' });
	const [compact, setCompact] = useState(false);
	const Control = compact ? MiniResponsive : Responsive;
	return (
		<VStack>
			{!showMode && (
				<Toggle
					label='Use compact toolbar control'
					checked={compact}
					onChange={setCompact}
				/>
			)}
			{showMode && <p className={muted}>Open responsive overrides to switch modes. Switching modes keeps the default value and clears breakpoint overrides.</p>}
			<Control
				label='Gallery columns'
				value={value}
				onChange={setValue}
				breakpoints={breakpoints}
				breakpointData={breakpointData}
				options={galleryOptions}
				noModeSelect={!showMode}
			>
				{(controls) => (controls.isInlineCollapsedView ? <OptionPicker.Menu {...getGalleryPicker(controls)} /> : <OptionPicker.Buttons {...getGalleryPicker(controls)} />)}
			</Control>
			<GalleryPreview value={value} />
		</VStack>
	);
}

function BreakpointPreviewExample() {
	const [desktopFirst, setDesktopFirst] = useState(false);
	const value = desktopFirst ? { _desktopFirst: true, _default: '3', 'max-tablet': '1', 'max-desktop': '2' } : { _default: '1', tablet: '2', desktop: '3' };
	return (
		<VStack>
			<Toggle
				label='Show desktop-first rules'
				checked={desktopFirst}
				onChange={setDesktopFirst}
			/>
			<p className={muted}>Compare two ways to set the same gallery layout: one column below 640 px, two from 640 px, and three from 960 px.</p>
			<div className='es:max-w-full es:overflow-x-auto'>
				<ResponsivePreview
					value={value}
					options={galleryOptions}
					breakpoints={breakpoints}
					desktopFirstBreakpoints={['max-tablet', 'max-desktop']}
					breakpointData={breakpointData}
				/>
			</div>
		</VStack>
	);
}

function ColumnOutputExample() {
	const [range, setRange] = useState<[number, number]>([3, 8]);
	const [start, end] = range;
	const span = end - start + 1;
	return (
		<VStack>
			<ColumnConfigSlider
				label='Pull quote columns'
				value={range}
				onChange={setRange}
			/>
			<BlockPreview label='Article grid preview'>
				<div className='es:grid es:grid-cols-12 es:gap-4'>
					{Array.from({ length: 12 }, (_, index) => (
						<span
							key={index}
							aria-hidden='true'
							className='es:h-8 es:rounded-4 es:bg-gray-300'
						/>
					))}
					<blockquote
						className='es:min-w-0 es:rounded-6 es:bg-color-200 es:p-8 es:text-sm es:wrap-break-word es:text-color-1600'
						style={{ gridColumn: `${start} / span ${span}` }}
					>
						“A garden is never quite finished.”
					</blockquote>
				</div>
				<p className={muted}>
					Start: {start} · Span: {span} {span === 1 ? 'column' : 'columns'} · End: {end}
				</p>
			</BlockPreview>
			<Button
				onPress={() => setRange([3, 8])}
				disabled={start === 3 && end === 8}
			>
				Reset columns
			</Button>
		</VStack>
	);
}

function ColumnConfigExample() {
	const [range, setRange] = useState<[number, number]>([2, 13]);
	const [lockStart, setLockStart] = useState(false);
	const [lockedTemplate, setLockedTemplate] = useState(false);
	const [start, end] = range;
	return (
		<VStack>
			<Toggle
				label='Use locked site template'
				checked={lockedTemplate}
				onChange={setLockedTemplate}
			/>
			<Toggle
				label='Lock the start edge'
				checked={lockStart}
				onChange={setLockStart}
				disabled={lockedTemplate}
			/>
			<ColumnConfigSlider
				label='Hero banner placement'
				subtitle='12 content columns, plus two outer gutters'
				help='Move either edge into a gutter to extend the banner beyond the content area.'
				columns={14}
				showOuterAsGutter
				disableOffset={lockStart}
				disabled={lockedTemplate}
				value={range}
				onChange={setRange}
			/>
			<p className={muted}>{start === 1 || end === 14 ? 'The banner extends into the outer gutter.' : 'The banner stays inside the content grid.'}</p>
		</VStack>
	);
}

export const layoutGroups: [DemoGroup, DemoGroup] = [
	{
		id: 'layout',
		title: 'Layout & navigation',
		description: 'Compose block toolbars, editor panels, and settings pages.',
		examples: [
			{ id: 'stacks', title: 'Stacks & containers', icon: layoutAlt, content: <StackExample /> },
			{ id: 'spacer', title: 'Spacer', icon: verticalSpacing, content: <SpacerExample /> },
			{ id: 'base-ctrl', title: 'Field layout', icon: fieldLabel, content: <BaseControlExample /> },
			{ id: 'cont-panel', title: 'Panel', icon: group, content: <PanelExample /> },
			{ id: 'anim-vis', title: 'Animated visibility', icon: animationGeneric, content: <VisibilityExample /> },
			{ id: 'controlled-disclosure', title: 'Controlled disclosure', icon: dropdownClose, content: <ControlledDisclosureExample /> },
			{ id: 'expandable', title: 'Disclosure', icon: dropdownClose, content: <DisclosureExample /> },
			{ id: 'tabs', title: 'Tabs', icon: newTab, content: <TabsExample /> },
			{ id: 'opt-panel', title: 'Settings page', icon: options, content: <SettingsExample />, wide: true },
		],
	},
	{
		id: 'responsive',
		title: 'Responsive',
		description: 'Set breakpoint overrides and preview how content spans the grid.',
		examples: [
			{ id: 'responsive-2', title: 'Responsive & MiniResponsive', icon: responsive, content: <ResponsiveExample />, wide: true },
			{ id: 'responsive-mode', title: 'Responsive mode selector', icon: responsive, content: <ResponsiveExample showMode />, wide: true },
			{ id: 'resp-preview', title: 'Breakpoint previews', icon: previewResponsive, content: <BreakpointPreviewExample />, wide: true },
			{ id: 'column-output', title: 'Live column output', icon: columnGuttersLr, content: <ColumnOutputExample />, wide: true },
			{ id: 'col-config-slider', title: 'Column config slider', icon: columnGuttersLr, content: <ColumnConfigExample />, wide: true },
		],
	},
];
