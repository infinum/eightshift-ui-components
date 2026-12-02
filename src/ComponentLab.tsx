import { useState, type ComponentProps, type ReactNode } from 'react';
import { Button, ButtonGroup, Checkbox, Input, Notice, Switch, Toggle, ToggleButton } from '../lib';
import { options, save } from '../lib/icons';
import type { DemoGroup } from './DemoGallery';
import { AsyncSelectStatesLab, CheckboxPickerLab, LocalSelectStatesLab, MenuItemsLab, PickerActionsLab } from './OptionPickerLab';
import { FilePickerShellLabExample, SmartImageLabExample } from './VisualExamples';

const rowClass = 'es:flex es:flex-wrap es:items-center es:gap-8';
const gridClass = 'es:grid es:gap-12 es:sm:grid-cols-2';
const buttonTypes = ['primary', 'secondary', 'ghost', 'outline'] as const satisfies NonNullable<ComponentProps<typeof Button>['type']>[];

const buttonSizes = ['default', 'large'] as const;

function UrlOriginLab() {
	const [textUrl, setTextUrl] = useState(() => `${window.location.origin}/docs/getting-started`);
	const [linkUrl, setLinkUrl] = useState(() => `${window.location.origin}/docs/components?view=all#inputs`);
	const [inline, setInline] = useState(true);
	const [hideWhenStacked, setHideWhenStacked] = useState(false);
	const [fadeCurrentOrigin, setFadeCurrentOrigin] = useState(true);

	return (
		<>
			<p>Hover an inline field to see the origin animate in at reduced opacity, or focus it to see the full URL. In stacked mode, the origin is dimmed unless hiding is enabled.</p>
			<Toggle
				label='Inline layout'
				checked={inline}
				onChange={setInline}
			/>
			<Toggle
				label='Hide origin in stacked layout'
				checked={hideWhenStacked}
				onChange={setHideWhenStacked}
				disabled={inline || !fadeCurrentOrigin}
			/>
			<Toggle
				label='Enable origin styling'
				checked={fadeCurrentOrigin}
				onChange={setFadeCurrentOrigin}
			/>
			<Input.Text
				type='url'
				label='Plain URL'
				value={textUrl}
				onChange={setTextUrl}
				fadeCurrentOrigin={fadeCurrentOrigin}
				inline={inline}
				hideCurrentOrigin={inline || hideWhenStacked}
			/>
			<Input.Link
				label='Link URL'
				url={linkUrl}
				onChange={({ url }) => setLinkUrl(url ?? '')}
				fadeCurrentOrigin={fadeCurrentOrigin}
				inline={inline}
				hideCurrentOrigin={inline || hideWhenStacked}
			/>
		</>
	);
}

function ButtonMatrix() {
	return (
		<>
			<p>Each style shows its enabled, pending, and disabled states. Hover or tab through the enabled buttons to inspect interaction states.</p>
			<div className={gridClass}>
				{buttonTypes.map((type) => (
					<div
						key={type}
						className='es:space-y-4'
					>
						<h5 className='es:font-mono es:text-xs'>{type}</h5>
						<div className={`${rowClass} es:rounded-8 es:bg-gray-300 es:p-8`}>
							<Button
								type={type}
								icon={save}
							>
								Enabled
							</Button>
							<Button
								type={type}
								pending
							>
								Pending
							</Button>
							<Button
								type={type}
								disabled
							>
								Disabled
							</Button>
						</div>
					</div>
				))}
			</div>
			<div className={rowClass}>
				{buttonSizes.map((size) => (
					<Button
						key={size}
						size={size}
						icon={save}
					>
						{size}
					</Button>
				))}
				<Button
					icon={options}
					aria-label='Icon-only button'
					tooltip='Icon-only button'
				/>
			</div>
			<div className={rowClass}>
				<Button
					type='primary'
					className='es-uic-theme-red'
				>
					Delete
				</Button>
				<Button
					type='primary'
					className='es-uic-theme-purple'
				>
					Press me
				</Button>
				<Button
					type='outline'
					className='es-uic-theme-blue'
				>
					Blue outline
				</Button>
			</div>
			<div className={`${rowClass} es:rounded-8 es:bg-slate-800 es:p-8`}>
				<Button.Glass tone='light'>Light glass</Button.Glass>
			</div>
			<div className={`${rowClass} es:rounded-8 es:bg-slate-200 es:p-8`}>
				<Button.Glass>Dark glass</Button.Glass>
				<Button.Glass tone='accent'>Accent glass</Button.Glass>
				<Button.Glass
					tone='accent'
					className='es-uic-theme-red'
				>
					Red accent glass
				</Button.Glass>
				<Button.Glass pending>Pending glass</Button.Glass>
				<Button.Glass disabled>Disabled glass</Button.Glass>
			</div>
		</>
	);
}

function ButtonGroupExample({ type, vertical }: { type: 'segmented' | 'split'; vertical: boolean }) {
	const [selected, setSelected] = useState('Start');
	const orientation = vertical ? 'Vertical' : 'Horizontal';
	const label = `${orientation} ${type}`;

	return (
		<div className='es:space-y-4'>
			<h5 className='es:font-mono es:text-xs'>{label}</h5>
			<ButtonGroup
				type={type}
				vertical={vertical}
				aria-label={label}
				className='es:w-fit'
			>
				{['Start', 'Center', 'End'].map((position) => (
					<ToggleButton
						key={position}
						selected={selected === position}
						onChange={() => setSelected(position)}
					>
						{position}
					</ToggleButton>
				))}
			</ButtonGroup>
		</div>
	);
}

function ButtonGroupMatrix() {
	return (
		<div className={gridClass}>
			<ButtonGroupExample
				type='segmented'
				vertical={false}
			/>
			<ButtonGroupExample
				type='split'
				vertical={false}
			/>
			<ButtonGroupExample
				type='segmented'
				vertical
			/>
			<ButtonGroupExample
				type='split'
				vertical
			/>
		</div>
	);
}

function ToggleButtonExample({ type, initial }: { type: (typeof buttonTypes)[number]; initial: boolean }) {
	const [selected, setSelected] = useState(initial);
	return (
		<ToggleButton
			type={type}
			selected={selected}
			onChange={setSelected}
		>
			{selected ? 'On' : 'Off'}
		</ToggleButton>
	);
}

function ToggleButtonMatrix() {
	return (
		<div className={gridClass}>
			{buttonTypes.map((type) => (
				<div
					key={type}
					className='es:space-y-4'
				>
					<h5 className='es:font-mono es:text-xs'>{type}</h5>
					<div className={rowClass}>
						<ToggleButtonExample
							type={type}
							initial={false}
						/>
						<ToggleButtonExample
							type={type}
							initial
						/>
						<ToggleButton
							type={type}
							selected
							disabled
						>
							Disabled
						</ToggleButton>
					</div>
				</div>
			))}
		</div>
	);
}

function TextInputMatrix({ Field }: { Field: typeof Input.Text | typeof Input.Search | typeof Input.TextArea }) {
	const [empty, setEmpty] = useState('');
	const [value, setValue] = useState('Sample value');
	return (
		<div className={gridClass}>
			<Field
				label='Empty'
				placeholder='Type here…'
				value={empty}
				onChange={setEmpty}
			/>
			<Field
				label='Filled'
				value={value}
				onChange={setValue}
			/>
			<Field
				label='Disabled'
				value='Sample value'
				disabled
			/>
			<Field
				label='Disabled with placeholder'
				placeholder='Type here…'
				disabled
			/>
			<Field
				label='Read-only'
				value='Sample value'
				readOnly
			/>
			<Field
				label='Invalid'
				value='Sample value'
				aria-invalid='true'
				help='Example validation message.'
			/>
		</div>
	);
}

function CheckboxMatrix() {
	const [checked, setChecked] = useState(false);
	const [selected, setSelected] = useState(true);
	const [mixed, setMixed] = useState(true);
	return (
		<div className={gridClass}>
			<Checkbox
				label='Initially unchecked'
				checked={checked}
				onChange={setChecked}
			/>
			<Checkbox
				label='Initially checked'
				checked={selected}
				onChange={setSelected}
			/>
			<Checkbox
				label='Initially mixed'
				indeterminate={mixed}
				checked={!mixed}
				onChange={() => setMixed(!mixed)}
			/>
			<Checkbox
				label='Read-only'
				readOnly
				checked
			/>
			<Checkbox
				label='Disabled unchecked'
				disabled
			/>
			<Checkbox
				label='Disabled checked'
				disabled
				checked
			/>
		</div>
	);
}

function SwitchExample({ size, initial }: { size: ComponentProps<typeof Switch>['size']; initial: boolean }) {
	const [checked, setChecked] = useState(initial);
	return (
		<Switch
			aria-label={`${size} switch, initially ${initial ? 'on' : 'off'}`}
			size={size}
			checked={checked}
			onChange={setChecked}
		/>
	);
}

function SwitchMatrix() {
	return (
		<div className={gridClass}>
			{(['small', 'medium', 'default'] as const).map((size) => (
				<div
					key={size}
					className='es:space-y-4'
				>
					<h5 className='es:font-mono es:text-xs'>{size}</h5>
					<div className={rowClass}>
						<SwitchExample
							size={size}
							initial={false}
						/>
						<SwitchExample
							size={size}
							initial
						/>
						<Switch
							aria-label={`${size} disabled switch`}
							size={size}
							checked
							disabled
						/>
						<Switch
							aria-label={`${size} mixed switch`}
							size={size}
							isIndeterminate
						/>
					</div>
				</div>
			))}
		</div>
	);
}

function ToggleMatrix() {
	const [checked, setChecked] = useState(false);
	const [withDescription, setWithDescription] = useState(true);
	const [mixed, setMixed] = useState(true);
	return (
		<div className={gridClass}>
			<Toggle
				label='Interactive'
				checked={checked}
				onChange={setChecked}
			/>
			<Toggle
				label='With icon and description'
				subtitle='Additional context'
				icon={options}
				checked={withDescription}
				onChange={setWithDescription}
			/>
			<Toggle
				label='Disabled'
				checked
				disabled
				onChange={setChecked}
			/>
			<Toggle
				label='Initially mixed'
				checked={!mixed}
				isIndeterminate={mixed}
				onChange={() => setMixed(!mixed)}
			/>
		</div>
	);
}

function NoticeMatrix() {
	return (
		<div className={gridClass}>
			{(['default', 'info', 'success', 'warning', 'error', 'placeholder'] as const).map((type) => (
				<Notice
					key={type}
					type={type}
					label={type}
					subtitle='Example supporting text.'
				/>
			))}
		</div>
	);
}

type LabEntry = { id: string; title: string; content: ReactNode };

const matrices = new Map<string, LabEntry[]>([
	[
		'button',
		[
			{ id: 'button', title: 'Button', content: <ButtonMatrix /> },
			{ id: 'button-group', title: 'ButtonGroup', content: <ButtonGroupMatrix /> },
			{ id: 'toggle-button', title: 'ToggleButton', content: <ToggleButtonMatrix /> },
		],
	],
	[
		'input',
		[
			{ id: 'text', title: 'Input.Text', content: <TextInputMatrix Field={Input.Text} /> },
			{ id: 'search', title: 'Input.Search', content: <TextInputMatrix Field={Input.Search} /> },
			{ id: 'textarea', title: 'Input.TextArea', content: <TextInputMatrix Field={Input.TextArea} /> },
		],
	],
	[
		'toggle',
		[
			{ id: 'toggle', title: 'Toggle', content: <ToggleMatrix /> },
			{ id: 'switch', title: 'Switch', content: <SwitchMatrix /> },
		],
	],
	[
		'checbox',
		[
			{ id: 'checkbox', title: 'Checkbox', content: <CheckboxMatrix /> },
			{ id: 'picker-select-all', title: 'OptionPicker.Checkboxes · Select all', content: <CheckboxPickerLab /> },
		],
	],
	['menu', [{ id: 'picker-menu-items', title: 'OptionPicker.MenuItems', content: <MenuItemsLab /> }]],
	['button-options', [{ id: 'picker-actions', title: 'OptionPicker.Buttons · Actions and split layout', content: <PickerActionsLab /> }]],
	['select', [{ id: 'local-select-states', title: 'OptionPicker.Select & MultiSelect · Disabled and empty', content: <LocalSelectStatesLab /> }]],
	['async-select', [{ id: 'async-select-states', title: 'OptionPicker.SelectAsync & MultiSelectAsync · Loading and no results', content: <AsyncSelectStatesLab /> }]],
	['link-input', [{ id: 'url-origin-fade', title: 'URL inputs · Current-origin display', content: <UrlOriginLab /> }]],
	['notice', [{ id: 'notice', title: 'Notice', content: <NoticeMatrix /> }]],
	['file-picker-shell', [{ id: 'file-picker-shell', title: 'FilePickerShell', content: <FilePickerShellLabExample /> }]],
	['smart-img', [{ id: 'smart-img', title: 'SmartImage', content: <SmartImageLabExample /> }]],
]);

const componentNames = new Map([
	['button', 'Publishing buttons'],
	['checbox', 'OptionPicker.Checkboxes'],
	['radio', 'OptionPicker.Radios & Segmented'],
	['matrix-align', 'OptionPicker.Alignment'],
	['select', 'OptionPicker.Select'],
	['multi-select', 'OptionPicker.MultiSelect'],
	['async-select', 'OptionPicker.SelectAsync'],
	['async-multi-select', 'OptionPicker.MultiSelectAsync'],
	['controlled-popover', 'Popover'],
	['triggered-popover', 'Popover.WithTrigger & PromptPopover'],
	['stacks', 'HStack, VStack & ControlGroup'],
	['base-ctrl', 'BaseControl & RichLabel'],
	['anim-vis', 'AnimatedVisibility'],
	['controlled-disclosure', 'Disclosure · Controlled'],
	['expandable', 'DisclosureGroup'],
	['opt-panel', 'PageHeader & IntroCard'],
	['resp-preview', 'BreakpointPreview & ResponsivePreview'],
	['column-output', 'ColumnConfigSliderOutput'],
	['col-config-slider', 'ColumnConfigSlider'],
	['placeholder', 'FilePlaceholder, ImagePlaceholder & EmptyState'],
]);

function ComponentLab({ groups }: { groups: readonly DemoGroup[] }) {
	const sections = groups
		.filter(({ id }) => id !== 'icons')
		.map(({ id, title, examples }) => ({
			id,
			title,
			entries: examples.flatMap((example) => {
				if (example.id === 'cont-panel') {
					return [];
				}
				const entries = matrices.get(example.id) ?? [];
				if (['input', 'toggle', 'notice', 'file-picker-shell', 'smart-img'].includes(example.id)) {
					return entries;
				}
				return [...entries, { id: `example-${example.id}`, title: componentNames.get(example.id) ?? example.title.split(' · ')[0], content: example.content }];
			}),
		}));

	return (
		<div className='es:space-y-24'>
			<nav
				aria-label='Jump to component family'
				className={rowClass}
			>
				{sections.map(({ id, title }) => (
					<a
						key={id}
						href={`#lab-${id}`}
						className='es:text-color-1100 es:underline es:underline-offset-2'
					>
						{title}
					</a>
				))}
			</nav>
			{sections.map(({ id, title, entries }) => (
				<section
					key={id}
					id={`lab-${id}`}
					aria-labelledby={`lab-${id}-heading`}
					className='es:space-y-16'
				>
					<h3
						id={`lab-${id}-heading`}
						className='es:text-xl es:font-medium es:text-gray-1600'
					>
						{title}
					</h3>
					{entries.map((entry) => (
						<section
							key={entry.id}
							className='es:min-w-0 es:space-y-12 es:rounded-12 es:border es:border-gray-300 es:p-16'
						>
							<h4 className='es:text-base es:font-medium es:text-gray-1600'>{entry.title}</h4>
							{entry.content}
						</section>
					))}
				</section>
			))}
		</div>
	);
}

export function createComponentLabGroup(groups: readonly DemoGroup[]): DemoGroup {
	return {
		id: 'component-lab',
		title: 'Component lab',
		description: 'All controls in one place. Compare variants and states side by side, or jump to a component family.',
		examples: [{ id: 'component-lab', title: 'All components', icon: options, content: <ComponentLab groups={groups} />, wide: true }],
	};
}
