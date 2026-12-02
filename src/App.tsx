import { useState } from 'react';
import { Button, List, MenuItem, OptionPicker, Popover, RichLabel, Toggle } from '../lib';
import { cursorMove, file, options } from '../lib/icons';
import './preview.css';
import { DemoGallery, type DemoGroup } from './DemoGallery';
import { fieldGroups } from './FieldExamples';
import { actionGroups } from './ActionExamples';
import { layoutGroups } from './LayoutExamples';
import { visualGroups } from './VisualExamples';
import { createComponentLabGroup } from './ComponentLab';

const initialQueue = [
	{ title: 'Weekend city guide', owner: 'Editorial', status: 'Ready', priority: true },
	{ title: 'Library reopening', owner: 'News desk', status: 'In review', priority: false },
	{ title: 'June events roundup', owner: 'Community', status: 'Draft', priority: false },
];

function PublishingQueueExample() {
	const [items, setItems] = useState(initialQueue);
	const [showDividers, setShowDividers] = useState(true);

	return (
		<div className='es:space-y-12'>
			<Toggle
				label='Show row dividers'
				checked={showDividers}
				onChange={setShowDividers}
			/>
			<List.Reorderable
				dividers={showDividers}
				label='Publishing queue'
				subtitle='Reorder the queue or change priority from a row’s menu.'
				items={items}
				onChange={setItems}
				itemClassName='es:rounded-8 es:bg-gray-200/50 es:px-10 es:py-6'
				itemMenuOptions={({ title, priority, updateData }) => (
					<MenuItem onPress={() => updateData({ priority: !priority })}>{priority ? `Clear priority for ${title}` : `Prioritize ${title}`}</MenuItem>
				)}
			>
				{({ title, owner, status, priority, itemIndex }, { dragHandle }) => (
					<div className='es:flex es:flex-wrap es:items-center es:gap-8'>
						<span className='es:w-20 es:text-center es:text-xs es:text-gray-1000 es:tabular-nums'>{itemIndex + 1}</span>
						<RichLabel
							icon={file}
							label={title}
							subtitle={owner}
							className='es:min-w-0 es:flex-1'
						/>
						{dragHandle}
						<span className='es:rounded-full es:bg-canvas es:px-8 es:py-3 es:text-xs'>{status}</span>
						{priority && <span className='es:rounded-full es:bg-color-200 es:px-8 es:py-3 es:text-xs es:text-color-1400'>Priority</span>}
					</div>
				)}
			</List.Reorderable>
			<Button
				type='outline'
				onPress={() => setItems(initialQueue)}
			>
				Reset queue
			</Button>
		</div>
	);
}

const customReorderableExample = { id: 'custom-reorderable-list', title: 'List.Reorderable · Publishing queue', icon: cursorMove, content: <PublishingQueueExample /> };
const [colorExamples, mediaExamples, iconExamples] = visualGroups;
const exampleGroups: [DemoGroup, ...DemoGroup[]] = [
	...fieldGroups,
	...actionGroups.map((group): DemoGroup => (group.id === 'lists' ? { ...group, examples: [...group.examples, customReorderableExample] } : group)),
	colorExamples,
	...layoutGroups,
	mediaExamples,
	iconExamples,
];
const groups: [DemoGroup, ...DemoGroup[]] = [...exampleGroups, createComponentLabGroup(exampleGroups)];

function App() {
	const [controlTheme, setControlTheme] = useState('default');
	const [useCustomFonts, setUseCustomFonts] = useState(true);
	const [colorMode, setColorMode] = useState('system');

	return (
		<DemoGallery
			groups={groups}
			settings={
				<Popover.WithTrigger
					triggerButtonIcon={options}
					triggerButtonProps={{ 'aria-label': 'Demo settings' }}
					className='es:min-w-340 es:space-y-12 es:p-16'
				>
					<OptionPicker.Segmented
						label='Color mode'
						value={colorMode}
						onChange={(value) => {
							setColorMode(String(value));
							const { classList } = document.documentElement;
							classList.toggle('es-uic-light', value === 'light');
							classList.toggle('es-uic-dark', value === 'dark');
						}}
						options={[
							{ value: 'system', label: 'System' },
							{ value: 'light', label: 'Light' },
							{ value: 'dark', label: 'Dark' },
						]}
					/>
					<Toggle
						label='Use custom fonts'
						checked={useCustomFonts}
						onChange={(checked) => {
							setUseCustomFonts(checked);

							const { style } = document.documentElement;
							if (checked) {
								style.removeProperty('--es-uic-sans-family');
								style.removeProperty('--es-uic-mono-family');
							} else {
								style.setProperty('--es-uic-sans-family', 'ui-sans-serif');
								style.setProperty('--es-uic-mono-family', 'ui-monospace');
							}
						}}
					/>
					<OptionPicker.Radios
						label='Control theme'
						value={controlTheme}
						onChange={(value) => {
							document.documentElement.classList.remove(`es-uic-theme-${controlTheme}`);

							setControlTheme(String(value));
							document.documentElement.classList.add(`es-uic-theme-${value}`);
						}}
						options={[
							{ value: 'default', label: 'Default' },
							{ value: 'green', label: 'Green' },
							{ value: 'blue', label: 'Blue' },
							{ value: 'orange', label: 'Orange' },
							{ value: 'purple', label: 'Purple' },
							{ value: 'red', label: 'Red' },
							{ value: 'magenta', label: 'Magenta' },
							{ value: 'yellow', label: 'Yellow' },
							{ value: 'mist', label: 'Mist' },
							{ value: 'mauve', label: 'Mauve' },
							{ value: 'olive', label: 'Olive' },
							{ value: 'slate', label: 'Slate' },
							{ value: 'mono', label: 'Monochrome' },
						]}
						vertical
					/>
				</Popover.WithTrigger>
			}
		/>
	);
}

export default App;
