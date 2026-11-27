import { useState, type ComponentProps } from 'react';
import { Button, Menu, MenuItem, MenuSeparator, OptionPicker, VStack } from '../lib';
import { isString } from '../lib/utilities/es-dash';

const options = [
	{ label: 'Compact', value: 'compact' },
	{ label: 'Comfortable', value: 'comfortable' },
	{ label: 'Spacious', value: 'spacious' },
];

export function MenuItemsLab() {
	const [value, setValue] = useState('compact');

	return (
		<VStack>
			<Menu
				triggerLabel='Open menu with picker items'
				aria-label='Density and actions'
			>
				<OptionPicker.MenuItems
					options={[...options, { label: 'Unavailable density', value: 'unavailable', disabled: true }]}
					value={value}
					onChange={(next) => setValue(String(next))}
				/>
				<MenuSeparator />
				<MenuItem onClick={() => setValue('compact')}>Reset density</MenuItem>
			</Menu>
			<p role='status'>Selected density: {value}</p>
		</VStack>
	);
}

export function CheckboxPickerLab() {
	const [value, setValue] = useState(['email', 'audit']);

	return (
		<OptionPicker.Checkboxes
			label='Notification channels'
			help='Starts mixed. Selecting or clearing all leaves the locked audit log selected.'
			selectAll
			selectAllLabel='Select all available channels'
			options={[
				{ label: 'Email', value: 'email' },
				{ label: 'In-app alerts', value: 'in-app' },
				{ label: 'Audit log (locked)', value: 'audit', disabled: true },
			]}
			value={value}
			onChange={setValue}
		/>
	);
}

export function PickerActionsLab() {
	const [stacked, setStacked] = useState('comfortable');
	const [inline, setInline] = useState('spacious');

	return (
		<VStack>
			<OptionPicker.Buttons
				label='Stacked density picker'
				options={options}
				value={stacked}
				onChange={(next) => setStacked(String(next))}
				action={<Button onPress={() => setStacked('compact')}>Reset stacked</Button>}
			/>
			<OptionPicker.Buttons
				label='Inline density picker'
				inline
				design='split'
				options={options}
				value={inline}
				onChange={(next) => setInline(String(next))}
				action={<Button onPress={() => setInline('compact')}>Reset inline</Button>}
			/>
		</VStack>
	);
}

export function LocalSelectStatesLab() {
	const ignoreChange = () => undefined;
	const [single, setSingle] = useState<string | null>(null);
	const [multiple, setMultiple] = useState<string[]>([]);

	return (
		<VStack>
			<OptionPicker.Select
				label='Disabled single select'
				options={options}
				value='compact'
				onChange={ignoreChange}
				simpleValue
				disabled
			/>
			<OptionPicker.MultiSelect
				label='Disabled multi select'
				options={options}
				value={['compact', 'comfortable']}
				onChange={ignoreChange}
				simpleValue
				disabled
			/>
			<p>Search for “zzz” in either picker below to see the no-results state.</p>
			<OptionPicker.Select
				label='Searchable single select'
				options={options}
				value={single}
				onChange={(next) => setSingle(isString(next) ? next : null)}
				simpleValue
				searchable
			/>
			<OptionPicker.MultiSelect
				label='Searchable multi select'
				options={options}
				value={multiple}
				onChange={(next) => setMultiple(Array.isArray(next) ? next.filter(isString) : [])}
				simpleValue
				searchable
			/>
		</VStack>
	);
}

async function fetchSlowOptions(query: string | undefined, signal: AbortSignal) {
	const term = query?.trim().toLowerCase();
	if (!term) {
		return options;
	}

	await new Promise<void>((resolve) => setTimeout(resolve, 2000));
	signal.throwIfAborted();
	return options.filter(({ label }) => label.toLowerCase().includes(term));
}

export function AsyncSelectStatesLab() {
	const [single, setSingle] = useState<ComponentProps<typeof OptionPicker.SelectAsync>['value']>(null);
	const [multiple, setMultiple] = useState<ComponentProps<typeof OptionPicker.MultiSelectAsync>['value']>([]);

	return (
		<VStack>
			<p>Type a search term and wait two seconds for the local fixture. Try “compact” for a match or “zzz” for no results.</p>
			<OptionPicker.SelectAsync
				label='Slow single select'
				value={single}
				onChange={setSingle}
				fetchFunction={fetchSlowOptions}
				clearable
			/>
			<OptionPicker.MultiSelectAsync
				label='Slow multi select'
				value={multiple}
				onChange={setMultiple}
				fetchFunction={fetchSlowOptions}
				clearable
			/>
		</VStack>
	);
}
