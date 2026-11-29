import { __ } from '@wordpress/i18n';
import type { ReactNode, RefObject } from 'react';
import { Button } from 'react-aria-components';
import { clsx } from 'clsx';
import { clear } from '../../icons/internal';

export const inputActionButtonClass =
	'es:grid es:size-24 es:shrink-0 es:place-items-center es:rounded-6 es:text-gray-1000 es:outline-hidden es:transition-colors es:hover:bg-gray-300 es:hover:text-gray-1400 es:focus-visible:outline-2 es:focus-visible:outline-offset-2 es:focus-visible:outline-color-900 es:focus-visible:outline-solid es:forced-colors:focus-visible:outline-[Highlight] es:icon:size-16';

const inputClearButtonClass = clsx(inputActionButtonClass, 'es:absolute es:top-1/2 es:-translate-y-1/2');

export const InputClearButton = ({ inputRef, onClear, icon = clear }: { inputRef: RefObject<HTMLInputElement | null>; onClear: () => void; icon?: ReactNode }) => (
	<Button
		slot={null}
		type='button'
		aria-label={__('Clear', 'eightshift-ui-components')}
		onPress={() => {
			inputRef.current?.focus();
			onClear();
		}}
		className={clsx(inputClearButtonClass, 'es:inset-e-4')}
	>
		{icon}
	</Button>
);

export const SearchFieldClearButton = () => (
	<Button
		slot='clear'
		type='button'
		aria-label={__('Clear', 'eightshift-ui-components')}
		className={clsx(inputClearButtonClass, 'es:inset-e-8 es:peer-placeholder-shown:invisible')}
	>
		{clear}
	</Button>
);
