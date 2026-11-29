import { __ } from '@wordpress/i18n';
import type { ReactNode, RefObject } from 'react';
import { Button } from 'react-aria-components';
import { clear } from '../../icons/internal';

export const InputClearButton = ({ inputRef, onClear, icon = clear }: { inputRef: RefObject<HTMLInputElement | null>; onClear: () => void; icon?: ReactNode }) => (
	<Button
		slot={null}
		type='button'
		aria-label={__('Clear', 'eightshift-ui-components')}
		onPress={() => {
			inputRef.current?.focus();
			onClear();
		}}
		className='es:absolute es:inset-e-4 es:top-1/2 es:grid es:size-24 es:-translate-y-1/2 es:place-items-center es:rounded-6 es:text-gray-1000 es:outline-hidden es:transition-colors es:hover:bg-gray-300 es:hover:text-gray-1400 es:focus-visible:outline-2 es:focus-visible:outline-offset-2 es:focus-visible:outline-color-900 es:focus-visible:outline-solid es:forced-colors:focus-visible:outline-[Highlight] es:icon:size-16'
	>
		{icon}
	</Button>
);
