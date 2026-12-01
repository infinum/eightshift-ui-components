import { LinkInput } from '../link-input/link-input';
import { NumberPicker } from '../number-picker/number-picker';
import { SearchInput, TextAreaInput, TextInput } from './input-field';

import { DateField, DatePicker, DateRangePicker, TimeField } from './date-controls';

export type { DateFieldProps, DatePickerProps, DateRangePickerProps, TimeFieldProps } from './date-controls';

/** Text, numeric, link, date, and time inputs. */
export const Input = {
	Text: TextInput,
	TextArea: TextAreaInput,
	Search: SearchInput,
	Number: NumberPicker,
	Link: LinkInput,
	DateField,
	TimeField,
	DatePicker,
	DateRangePicker,
};
