import { LinkInput } from '../link-input/link-input';
import { NumberPicker } from '../number-picker/number-picker';
import { SearchInput, TextAreaInput, TextInput } from './input-field';

/** Text, search, multiline, numeric, and link inputs. */
export const Input = {
	Text: TextInput,
	TextArea: TextAreaInput,
	Search: SearchInput,
	Number: NumberPicker,
	Link: LinkInput,
};
