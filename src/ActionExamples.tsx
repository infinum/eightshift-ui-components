import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import {
	Button,
	ButtonGroup,
	Checkbox,
	DecorativeTooltip,
	Draggable,
	DraggableHandle,
	DraggableListItem,
	Input,
	List,
	Menu,
	MenuItem,
	MenuSection,
	MenuSeparator,
	Modal,
	Notice,
	OptionPicker,
	Popover,
	PromptPopover,
	RepeaterItem,
	SubMenuItem,
	Switch,
	Toggle,
	Tooltip,
} from '../lib';
import {
	browser,
	buttonOutline,
	chatBubble,
	cursorMove,
	file,
	gridAutoRows,
	hamburgerMenu,
	hoverBackgroundGlow,
	info,
	link,
	magicFill,
	multiple,
	newTab,
	person,
	save,
	screenDesktop,
	screenMobile,
	trash,
	warningFill,
} from '../lib/icons';
import type { DemoGroup } from './DemoGallery';

const controlsClass = 'es:flex es:flex-wrap es:items-center es:gap-2';
const panelClass = 'es:space-y-3 es:rounded-xl es:border es:border-secondary-200 es:p-4';

function Status({ children }: { children: ReactNode }) {
	return (
		<p
			role='status'
			className='es:text-sm es:text-secondary-700'
		>
			{children}
		</p>
	);
}

const postTitle = 'A weekend at the waterfront';

function PublishingButtons() {
	const [status, setStatus] = useState('Draft · Unsaved changes');
	const [pending, setPending] = useState(false);
	const [locked, setLocked] = useState(false);
	const [preview, setPreview] = useState('Desktop');
	const saveTimer = useRef<ReturnType<typeof setTimeout>>();
	useEffect(() => () => clearTimeout(saveTimer.current), []);

	const saveDraft = () => {
		setPending(true);
		setStatus('Saving draft…');
		saveTimer.current = setTimeout(() => {
			setPending(false);
			setStatus('Draft saved locally.');
		}, 700);
	};
	const variants = [
		['simple', 'Revisions', 'Viewing the latest revision.'],
		['selectedSimple', 'Editor', 'Returned to the editor.'],
		['ghost', 'Readability', 'Readability check: no issues found.'],
		['selectedGhost', 'Show outline', 'Outline: Introduction → Waterfront route → Where to eat.'],
		['selected', 'Apply suggestions', 'Editorial suggestions applied.'],
		['danger', 'Move to trash', 'Draft moved to the local trash.'],
		['dangerSimple', 'Discard edits', 'Unsaved edits discarded.'],
		['dangerOutline', 'Remove schedule', 'Publishing schedule cleared.'],
	] as const satisfies ReadonlyArray<readonly [ComponentProps<typeof Button>['type'], string, string]>;

	return (
		<>
			<div className={panelClass}>
				<p className='es:font-medium'>{postTitle}</p>
				<Checkbox
					label='Lock editing for review'
					checked={locked}
					onChange={setLocked}
				/>
				<div className={controlsClass}>
					<Button
						icon={save}
						pending={pending}
						disabled={locked}
						onPress={saveDraft}
					>
						Save draft
					</Button>
					<Button
						size='large'
						icon={newTab}
						disabled={locked || pending}
						onPress={() => setStatus('Post published in this preview.')}
					>
						Publish
					</Button>
					<ButtonGroup aria-label='Preview device'>
						{[
							{ label: 'Desktop', icon: screenDesktop },
							{ label: 'Mobile', icon: screenMobile },
						].map(({ label, icon }) => (
							<Button
								key={label}
								size='small'
								aria-label={label}
								aria-pressed={preview === label}
								type={preview === label ? 'selectedOutline' : 'outline'}
								icon={icon}
								onPress={() => setPreview(label)}
							/>
						))}
					</ButtonGroup>
				</div>
				<div className={controlsClass}>
					{variants.map(([type, label, result]) => (
						<Button
							key={type}
							type={type}
							flat={type === 'simple'}
							size='small'
							icon={type === 'selected' ? magicFill : undefined}
							disabled={locked || pending}
							onPress={() => setStatus(result)}
						>
							{label}
						</Button>
					))}
				</div>
				<Status>
					{status} · {preview} preview
				</Status>
			</div>
			<div className='es:space-y-3 es:rounded-xl es:bg-linear-to-br es:from-sky-800 es:via-teal-700 es:to-amber-300 es:p-4 es:text-white'>
				<p className='es:font-medium'>Featured image controls</p>
				<div className={controlsClass}>
					<Button
						type='glass'
						onPress={() => setStatus('Cover crop opened.')}
					>
						Crop
					</Button>
					<Button
						type='glassDark'
						onPress={() => setStatus('Wide cover applied.')}
					>
						Fit to cover
					</Button>
					<Button
						type='selectedGlass'
						onPress={() => setStatus('Caption shown on the cover.')}
					>
						Show caption
					</Button>
					<Button
						type='dangerGlass'
						onPress={() => setStatus('Cover removed from the draft.')}
					>
						Remove cover
					</Button>
					<Button
						type='dangerGhost'
						icon={trash}
						aria-label='Remove image credit'
						onPress={() => setStatus('Image credit removed.')}
					/>
				</div>
			</div>
		</>
	);
}

const densityOptions = [
	{ label: 'Compact', value: 'compact', icon: gridAutoRows },
	{ label: 'Comfortable', value: 'comfortable', icon: multiple },
];

function EditorialMenus() {
	const [status, setStatus] = useState('No changes yet.');
	const [density, setDensity] = useState('comfortable');
	const [showAuthors, setShowAuthors] = useState(true);
	const [sort, setSort] = useState('Newest first');
	const changeDensity: NonNullable<ComponentProps<typeof OptionPicker.Menu>['onChange']> = (value) => {
		const option = densityOptions.find(({ value: densityValue }) => densityValue === value);
		if (option) {
			setDensity(option.value);
		}
	};

	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Posts dashboard</p>
			<div className={controlsClass}>
				<Menu
					triggerLabel='Post actions'
					aria-label='Post actions'
				>
					<MenuSection label={postTitle}>
						<MenuItem
							primary
							icon={save}
							onClick={() => setStatus('Draft saved.')}
						>
							Save draft
						</MenuItem>
						<MenuItem
							endIcon={newTab}
							subtitle='Only visible to editors'
							onClick={() => setStatus('Private preview ready.')}
						>
							Preview draft
						</MenuItem>
						<SubMenuItem trigger={<MenuItem>Export</MenuItem>}>
							<MenuItem onClick={() => setStatus('Plain-text export prepared locally.')}>Plain text</MenuItem>
							<SubMenuItem trigger={<MenuItem>WordPress</MenuItem>}>
								<MenuItem onClick={() => setStatus('WordPress XML export prepared locally.')}>WordPress XML</MenuItem>
							</SubMenuItem>
						</SubMenuItem>
					</MenuSection>
					<MenuSeparator />
					<MenuItem
						danger
						icon={trash}
						onClick={() => setStatus('Post moved to the local trash.')}
					>
						Move to trash
					</MenuItem>
				</Menu>
				<Menu
					triggerLabel='View options'
					aria-label='View options'
					keepOpen
				>
					<MenuSection label='Columns'>
						<MenuItem
							checked={showAuthors}
							onClick={() => setShowAuthors(!showAuthors)}
						>
							Show authors
						</MenuItem>
					</MenuSection>
					<MenuSection label='Sort by'>
						{['Newest first', 'Title A–Z'].map((label) => (
							<MenuItem
								key={label}
								id={label}
								selected={sort === label}
								onClick={() => setSort(label)}
							>
								{label}
							</MenuItem>
						))}
					</MenuSection>
					<MenuSeparator />
					<OptionPicker.Submenu
						label='Row density'
						icon={gridAutoRows}
						subtitle
						value={density}
						onChange={changeDensity}
						options={densityOptions}
					/>
				</Menu>
				<OptionPicker.Menu
					label='Row density'
					value={density}
					onChange={changeDensity}
					options={densityOptions}
					noTriggerLabel
				/>
			</div>
			<Status>
				{status} {sort} · {density} rows · Authors {showAuthors ? 'shown' : 'hidden'}.
			</Status>
		</div>
	);
}

function PublishingDetails() {
	const anchor = useRef<HTMLButtonElement>(null);
	const [open, setOpen] = useState(false);
	const [notify, setNotify] = useState(true);
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Scheduled newsletter</p>
			<p>Friday, 9:00 AM · Site time</p>
			<Button
				forwardedRef={anchor}
				onPress={() => setOpen(!open)}
				aria-haspopup='dialog'
				aria-expanded={open}
				icon={info}
			>
				Publishing details
			</Button>
			<Popover
				triggerRef={anchor}
				isOpen={open}
				onOpenChange={setOpen}
				aria-label='Publishing details'
				placement='bottom start'
				showArrow
			>
				<div className='es:space-y-3'>
					<p>Audience: Waterfront Weekly subscribers</p>
					<Checkbox
						checked={notify}
						onChange={setNotify}
						label='Email the editorial team'
					/>
					<Button onPress={() => setOpen(false)}>Done</Button>
				</div>
			</Popover>
			<Status>Team notification {notify ? 'enabled' : 'disabled'}.</Status>
		</div>
	);
}

const postPrompts = [
	{
		type: 'default',
		icon: save,
		action: 'Restore revision',
		label: 'Restore the previous draft?',
		subtitle: 'This replaces the current title and body with the saved revision.',
		result: 'Previous revision restored.',
	},
	{
		type: 'success',
		icon: newTab,
		action: 'Publish',
		label: 'Publish this post?',
		subtitle: 'The article will be marked public in the local preview.',
		result: 'Post published in this preview.',
	},
	{
		type: 'ai',
		icon: magicFill,
		action: 'Use suggested excerpt',
		label: 'Apply the suggested excerpt?',
		subtitle: 'Replace the excerpt with “A two-day guide to the waterfront.”',
		result: 'Suggested excerpt applied.',
	},
	{
		type: 'danger',
		icon: warningFill,
		action: 'Move to trash',
		label: 'Move this post to trash?',
		subtitle: 'It will no longer appear in the local posts dashboard.',
		result: 'Post moved to the local trash.',
	},
] as const;

function PublishingPrompts() {
	const [status, setStatus] = useState('No changes yet.');
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>{postTitle}</p>
			<div className={controlsClass}>
				<Popover.WithTrigger
					triggerButtonLabel='Review checklist'
					triggerButtonIcon={info}
					aria-label='Review checklist'
					showArrow
				>
					<ul className='es:list-disc es:space-y-1 es:ps-4'>
						<li>Headline and byline reviewed</li>
						<li>Cover image credit verified</li>
						<li>Excerpt needs approval</li>
					</ul>
				</Popover.WithTrigger>
				{postPrompts.map(({ type, icon, action, label, subtitle, result }) => (
					<PromptPopover
						key={type}
						type={type}
						icon={icon}
						triggerButtonLabel={action}
						tooltip={action}
						label={label}
						subtitle={subtitle}
						primaryLabel={action}
						secondaryLabel='Cancel'
						onPrimary={(close) => {
							setStatus(result);
							close();
						}}
					/>
				))}
			</div>
			<Status>{status}</Status>
		</div>
	);
}

function RevisionModals() {
	const [open, setOpen] = useState(false);
	const [restored, setRestored] = useState(false);
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Revisions · {postTitle}</p>
			<div className={controlsClass}>
				<Modal
					title='Compare revisions'
					triggerLabel='Compare revisions'
					width='wide'
					actions={<Button slot='close'>Done</Button>}
				>
					<div className='es:grid es:gap-4 es:sm:grid-cols-2'>
						<Notice
							label='Previous · 09:12'
							subtitle='Start at the marina and walk east along the quay.'
						/>
						<Notice
							type='info'
							label='Current · 11:40'
							subtitle='Start at the ferry terminal and follow the accessible promenade to Pier 5.'
						/>
					</div>
				</Modal>
				<Modal
					title='Autosave details'
					triggerLabel='Autosave details'
					noBackdrop
				>
					<p>Autosaved at 11:42 by Maya Chen. The draft is stored locally in this preview.</p>
				</Modal>
				<Modal
					triggerLabel='Draft permalink'
					aria-label='Draft permalink'
				>
					<code>/posts/weekend-at-the-waterfront</code>
				</Modal>
				<Button
					type='outline'
					onPress={() => setOpen(true)}
				>
					Restore revision
				</Button>
				<Modal
					open={open}
					onOpenChange={setOpen}
					title='Restore the 09:12 revision?'
					noCloseButton
					actions={
						<>
							<Button
								type='simple'
								slot='close'
							>
								Cancel
							</Button>
							<Button
								onPress={() => {
									setRestored(true);
									setOpen(false);
								}}
							>
								Restore
							</Button>
						</>
					}
				>
					<p>The restored copy will become the current draft. The existing revision remains in history.</p>
				</Modal>
			</div>
			<Status>Current revision: {restored ? '09:12 · Restored' : '11:40 · Maya Chen'}</Status>
		</div>
	);
}

function MediaTooltips() {
	const [status, setStatus] = useState('Hero image selected.');
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Media library · waterfront-cover.webp</p>
			<div className={controlsClass}>
				<Tooltip text='Use this image as the post cover'>
					<Button
						icon={file}
						onPress={() => setStatus('Featured image updated.')}
					>
						Set featured image
					</Button>
				</Tooltip>
				<Tooltip
					text='Remove the image from this post, not from the library'
					placement='bottom'
				>
					<Button
						type='dangerGhost'
						icon={trash}
						aria-label='Remove featured image'
						onPress={() => setStatus('Featured image removed.')}
					/>
				</Tooltip>
			</div>
			<div className={controlsClass}>
				<DecorativeTooltip
					text='WebP files use less storage'
					placement='top'
				>
					WebP
				</DecorativeTooltip>
				<DecorativeTooltip
					text='Original width × height in pixels'
					theme='light'
					placement='bottom'
				>
					1600 × 900
				</DecorativeTooltip>
				<DecorativeTooltip
					text='Size of the optimized file'
					theme='light'
					placement='left'
				>
					320 KB
				</DecorativeTooltip>
				<DecorativeTooltip
					text='Alternative text is set'
					theme='light'
					placement='right'
				>
					Alt text ready
				</DecorativeTooltip>
			</div>
			<Status>{status}</Status>
		</div>
	);
}

function ImportNotices() {
	const [retried, setRetried] = useState(false);
	return (
		<>
			<Notice
				label='WordPress content import'
				subtitle='waterfront-news.xml · Local preview'
			/>
			<Notice
				type='info'
				label='Links preserved'
				subtitle='Existing slugs were kept so internal links still match.'
			/>
			<Notice
				type='success'
				label='12 posts imported'
				subtitle='Posts were added as drafts for editorial review.'
			/>
			<Notice
				type='warning'
				label='Two duplicate tags skipped'
				subtitle='Existing Waterfront and Events tags were reused.'
			/>
			<div role='status'>
				{!retried && (
					<Notice
						type='error'
						label='One author could not be matched'
						subtitle='Retry using the site editor as the fallback author.'
					/>
				)}
				{retried && (
					<Notice
						type='success'
						label='Author mapping repaired'
						subtitle='The unmatched post is now assigned to the site editor.'
					/>
				)}
			</div>
			<Button
				type='outline'
				disabled={retried}
				onPress={() => setRetried(true)}
			>
				Retry author mapping
			</Button>
			<Notice
				type='placeholder'
				flat
				label='No import running'
			/>
			<Notice
				type='placeholder'
				icon={person}
				alignIconToTitle
				label='Author review queue is empty'
				subtitle='Posts awaiting reassignment will appear here after the next import.'
			/>
		</>
	);
}

const reviewChecklist = [
	{ title: 'Verify the venue address', complete: true },
	{ title: 'Check photo credits', complete: false },
	{ title: 'Proofread the excerpt', complete: false },
];

function ReviewChecklist() {
	const [items, setItems] = useState(reviewChecklist);
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Pre-publish checklist</p>
			<List
				items={items}
				onChange={setItems}
			>
				{({ title, complete, updateData, deleteItem }) => (
					<div className='es:flex es:items-center es:justify-between es:gap-2'>
						<Switch
							checked={complete}
							onChange={(value) => updateData({ complete: value })}
						>
							{title}
						</Switch>
						<Button
							aria-label={`Remove task: ${title}`}
							size='small'
							type='dangerGhost'
							icon={trash}
							onPress={deleteItem}
						/>
					</div>
				)}
			</List>
			<Status>
				{items.filter(({ complete }) => complete).length} of {items.length} tasks complete.
			</Status>
			<Button
				type='outline'
				onPress={() => setItems(reviewChecklist)}
			>
				Reset checklist
			</Button>
		</div>
	);
}

const sitePages = [
	{ label: 'Visit the waterfront', value: '/visit', metadata: { subtype: 'page' } },
	{ label: 'Upcoming events', value: '/events', metadata: { subtype: 'page' } },
	{ label: 'Contact the visitor center', value: '/contact', metadata: { subtype: 'page' } },
];
const findSitePages = (term: string) => sitePages.filter(({ label, value }) => `${label} ${value}`.toLowerCase().includes(term.trim().toLowerCase()));
const newLink = { title: 'New link', description: '', url: '', newWindow: false };
const primaryLinks = [
	{ ...newLink, title: 'Visit', url: '/visit', description: 'Plan a day by the water.' },
	{ ...newLink, title: 'Events', url: '/events', description: 'Find upcoming tours and markets.' },
	{ ...newLink, title: 'Contact', url: '/contact', description: 'Get help from the visitor center.' },
];

function NavigationEditor() {
	const [items, setItems] = useState(primaryLinks);
	const [footerItems, setFooterItems] = useState([{ ...newLink, title: 'Contact', url: '/contact' }]);
	const [lastChange, setLastChange] = useState('');
	return (
		<>
			<List.Editable
				label='Header navigation'
				icon={hamburgerMenu}
				subtitle='Use a row’s drag handle to reorder with a pointer or keyboard.'
				help='Open the list menu and choose Select items to remove several links at once. Keep at least one link.'
				items={items}
				onChange={(nextItems) => {
					setItems(nextItems);
					setLastChange('');
				}}
				itemLabelProp='title'
				allowBatchSelection
				minItems={1}
				maxItems={6}
				addDefaultItem={newLink}
				addButton={({ addItem, disabled }) => (
					<Button
						type='outline'
						disabled={disabled}
						onPress={() => addItem()}
					>
						Add navigation link
					</Button>
				)}
				onAfterItemAdd={() => setLastChange('Navigation link added.')}
				onAfterItemRemove={() => setLastChange('Navigation updated after removal.')}
			>
				{({ title, description, url, newWindow, updateData }) => (
					<RepeaterItem
						label={title || 'Untitled link'}
						subtitle={url}
						icon={link}
					>
						<Input.Text
							label='Navigation label'
							value={title}
							onChange={(value) => updateData({ title: value })}
						/>
						<Input.TextArea
							label='Description'
							value={description}
							onChange={(value) => updateData({ description: value })}
						/>
						<Input.Link
							label='Destination'
							url={url}
							onChange={({ url: value }) => updateData({ url: value })}
							fetchSuggestions={findSitePages}
						/>
						<Toggle
							label='Open in a new tab'
							icon={newTab}
							checked={newWindow}
							onChange={(value) => updateData({ newWindow: value })}
						/>
					</RepeaterItem>
				)}
			</List.Editable>
			<Status>
				{lastChange} {items.length} links in header navigation.
			</Status>
			<p className='es:text-sm'>Header preview: {items.map(({ title }) => title || 'Untitled link').join(' → ')}</p>
			<List.Editable
				label='Footer shortcuts'
				items={footerItems}
				onChange={setFooterItems}
				itemLabelProp='title'
				addDefaultItem={newLink}
				emptyState={
					<Notice
						type='placeholder'
						label='No footer shortcuts'
						subtitle='Add a link to help readers find important pages.'
					/>
				}
			>
				{({ title, url, updateData }) => (
					<RepeaterItem
						label={title || 'Untitled shortcut'}
						icon={link}
					>
						<Input.Text
							label='Shortcut label'
							value={title}
							onChange={(value) => updateData({ title: value })}
						/>
						<Input.Link
							label='Destination'
							url={url}
							onChange={({ url: value }) => updateData({ url: value })}
							fetchSuggestions={findSitePages}
						/>
					</RepeaterItem>
				)}
			</List.Editable>
		</>
	);
}

const homepageSections = [
	{ title: 'Featured story', visible: true },
	{ title: 'Upcoming events', visible: true },
	{ title: 'Newsletter signup', visible: false },
];
const sidebarWidgets = [
	{ title: 'Latest posts', visible: true },
	{ title: 'Site search', visible: true },
];

function HomepageOrder() {
	const [sections, setSections] = useState(homepageSections);
	const [widgets, setWidgets] = useState(sidebarWidgets);
	const [removed, setRemoved] = useState('');
	return (
		<>
			<p className='es:text-sm'>Drag sections into reading order, focus a handle to reorder with the keyboard, or use a row’s Move actions.</p>
			<List.Reorderable<(typeof homepageSections)[number]>
				label='Homepage sections'
				items={sections}
				onChange={setSections}
				itemControlsPlacement='custom'
				itemMenuOptions={({ deleteItem }) => (
					<MenuItem
						icon={trash}
						danger
						onClick={deleteItem}
					>
						Remove section
					</MenuItem>
				)}
				onAfterItemRemove={({ title }) => setRemoved(`${title} removed.`)}
			>
				{({ title, visible, updateData }, { dragHandle }) => (
					<DraggableListItem
						label={title}
						icon={file}
					>
						<Switch
							aria-label={`Show ${title}`}
							checked={visible}
							onChange={(value) => updateData({ visible: value })}
						/>
						{dragHandle}
					</DraggableListItem>
				)}
			</List.Reorderable>
			<List.Reorderable
				label='Sidebar widgets'
				items={widgets}
				onChange={setWidgets}
			>
				{({ title, visible, updateData }) => (
					<DraggableListItem
						label={title}
						icon={file}
					>
						<Switch
							aria-label={`Show ${title}`}
							checked={visible}
							onChange={(value) => updateData({ visible: value })}
						/>
					</DraggableListItem>
				)}
			</List.Reorderable>
			<Status>
				{removed} Visible sections:{' '}
				{sections
					.filter(({ visible }) => visible)
					.map(({ title }) => title)
					.join(' → ') || 'None'}
				.
			</Status>
			<Button
				type='outline'
				onPress={() => {
					setSections(homepageSections);
					setWidgets(sidebarWidgets);
					setRemoved('');
				}}
			>
				Reset homepage layout
			</Button>
		</>
	);
}

const dashboardCards = [
	{ id: 'drafts', title: 'Drafts', metric: '7', pinned: true },
	{ id: 'comments', title: 'Comments to review', metric: '3', pinned: true },
	{ id: 'subscribers', title: 'Newsletter subscribers', metric: '248', pinned: false },
];
const dashboardLayouts = [
	{ label: 'Grid', value: 'grid' },
	{ label: 'Horizontal', value: 'horizontal' },
	{ label: 'Vertical', value: 'vertical' },
] as const;
const dashboardLayoutClasses = {
	grid: 'es:grid es:grid-cols-2 es:gap-2 es:sm:grid-cols-3',
	horizontal: 'es:flex es:gap-2 es:overflow-x-auto',
	vertical: 'es:flex es:flex-col es:gap-2',
};

function DashboardLayout() {
	const [cards, setCards] = useState(dashboardCards);
	const [layout, setLayout] = useState<keyof typeof dashboardLayoutClasses>('grid');
	return (
		<div className={panelClass}>
			<p className='es:font-medium'>Editorial dashboard</p>
			<OptionPicker.Buttons
				label='Widget layout'
				value={layout}
				options={[...dashboardLayouts]}
				onChange={(value) => {
					const match = dashboardLayouts.find((option) => option.value === value);
					if (match) setLayout(match.value);
				}}
			/>
			<p className='es:text-sm'>Use each card’s grip to rearrange dashboard widgets.</p>
			<Draggable
				items={cards}
				onChange={setCards}
				className={dashboardLayoutClasses[layout]}
				axis={layout === 'grid' ? 'both' : layout}
			>
				{({ title, metric, pinned, updateData, deleteItem }, { itemRef }) => (
					<div
						ref={itemRef}
						className='es:min-w-0 es:space-y-2 es:rounded-lg es:border es:border-secondary-200 es:bg-secondary-50 es:p-3'
					>
						<div className='es:flex es:items-start es:justify-between es:gap-1'>
							<p className='es:font-medium'>{title}</p>
							<DraggableHandle />
						</div>
						<p className='es:text-2xl'>{metric}</p>
						<div className={controlsClass}>
							<Switch
								aria-label={`Pin ${title}`}
								checked={pinned}
								onChange={(value) => updateData({ pinned: value })}
							>
								Pinned
							</Switch>
							<Button
								size='small'
								type='dangerSimple'
								icon={trash}
								aria-label={`Remove widget: ${title}`}
								onPress={deleteItem}
							/>
						</div>
					</div>
				)}
			</Draggable>
			<Status>
				{cards.length} widgets · {cards.filter(({ pinned }) => pinned).length} pinned.
			</Status>
			<Button
				type='outline'
				onPress={() => {
					setCards(dashboardCards);
					setLayout('grid');
				}}
			>
				Reset dashboard
			</Button>
		</div>
	);
}

export const actionGroups: [DemoGroup, DemoGroup] = [
	{
		id: 'actions',
		title: 'Actions & feedback',
		description: 'Publishing tools, contextual menus, and feedback for editorial workflows.',
		examples: [
			{ id: 'button', title: 'Buttons', icon: buttonOutline, content: <PublishingButtons /> },
			{ id: 'menu', title: 'Menu', icon: hamburgerMenu, content: <EditorialMenus /> },
			{ id: 'controlled-popover', title: 'Controlled popover', icon: chatBubble, content: <PublishingDetails /> },
			{ id: 'triggered-popover', title: 'Popovers & prompts', icon: chatBubble, content: <PublishingPrompts /> },
			{ id: 'modal', title: 'Modal', icon: browser, content: <RevisionModals /> },
			{ id: 'tooltip', title: 'Tooltip', icon: hoverBackgroundGlow, content: <MediaTooltips /> },
			{ id: 'notice', title: 'Notice', icon: info, content: <ImportNotices /> },
		],
	},
	{
		id: 'lists',
		title: 'Lists & sorting',
		description: 'Manage a publishing checklist, edit navigation links, and rearrange dashboard widgets.',
		examples: [
			{ id: 'item-collection', title: 'List', icon: multiple, content: <ReviewChecklist /> },
			{ id: 'repeater', title: 'List.Editable', icon: gridAutoRows, content: <NavigationEditor /> },
			{ id: 'draggable-list', title: 'List.Reorderable', icon: cursorMove, content: <HomepageOrder /> },
			{ id: 'draggable', title: 'Draggable layouts', icon: cursorMove, content: <DashboardLayout /> },
		],
	},
];
