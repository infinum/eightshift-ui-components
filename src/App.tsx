import { useState } from 'react';
import { OptionPicker, Popover, Toggle } from '../lib';
import { options } from '../lib/icons';
import '../lib/style';
import { DemoGallery, type DemoGroup } from './DemoGallery';
import { fieldGroups } from './FieldExamples';
import { actionGroups } from './ActionExamples';
import { layoutGroups } from './LayoutExamples';
import { visualGroups } from './VisualExamples';

const [colorExamples, mediaExamples, iconExamples] = visualGroups;
const groups: [DemoGroup, ...DemoGroup[]] = [...fieldGroups, ...actionGroups, colorExamples, ...layoutGroups, mediaExamples, iconExamples];

function App() {
	const [controlTheme, setControlTheme] = useState('default');
	const [useCustomFonts, setUseCustomFonts] = useState(true);

	return (
		<DemoGallery
			groups={groups}
			settings={
				<Popover.WithTrigger
					triggerButtonIcon={options}
					triggerButtonProps={{ 'aria-label': 'Demo settings' }}
					className='es:space-y-3 es:p-4'
				>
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
