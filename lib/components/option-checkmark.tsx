import { menuItemCheck } from '../icons/internal';

export function OptionCheckmark({ selected }: { selected: boolean }) {
	return (
		<span
			aria-hidden='true'
			className='es:ms-auto es:grid es:size-18 es:shrink-0 es:place-items-center es:icon:size-18!'
		>
			{selected && menuItemCheck}
		</span>
	);
}
