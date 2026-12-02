import { MatrixAlign } from '../matrix-align/matrix-align';
import { AsyncMultiSelect } from '../select/async-multi-select';
import { AsyncSelect } from '../select/async-select';
import { MultiSelect } from '../select/multi-select';
import { Select } from '../select/single-select';
import { Buttons } from './buttons';
import { Checkboxes } from './checkboxes';
import { MenuItems, MenuPicker, Submenu } from './menu';
import { Point } from './point';
import { Radios, Segmented } from './radios';

/** Choose one or more options from a built-in set or a local or remote list. */
export const OptionPicker = {
	Alignment: MatrixAlign,
	Point,
	Buttons,
	Radios,
	Segmented,
	Checkboxes,
	Menu: MenuPicker,
	Submenu,
	MenuItems,
	Select,
	SelectAsync: AsyncSelect,
	MultiSelect,
	MultiSelectAsync: AsyncMultiSelect,
};
