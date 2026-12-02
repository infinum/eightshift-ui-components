import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export type ButtonSize = 'default' | 'large';
export type ButtonType = 'primary' | 'secondary' | 'ghost' | 'outline';

const quietButton = 'es:text-gray-1300 es:hover:bg-color-200 es:hover:text-color-1400 es:pressed:bg-color-200 es:pressed:text-color-1400';
const buttonStyles = {
	primary: 'es-button-primary es:bg-color-100 es:text-color-1400 es:pressed:bg-color-200',
	secondary: 'es-control-neutral-shadow es:bg-gray-100 es:text-gray-1400 es:pressed:bg-gray-200',
	ghost: quietButton,
	outline: clsx(
		quietButton,
		'es:inset-ring es:inset-ring-gray-400 es:hover:inset-ring-color-500 es:focus-visible:inset-ring-color-500 es:aria-pressed:inset-ring-color-500 es:pressed:inset-ring-color-500',
	),
};

export const buttonLayout = cva(
	[
		'es:font-normal',
		'es:flex es:items-center es:justify-center',
		'es:text-13 es:transition-plus es:ease-spring-smooth',
		'es:focus-highlight es:outline-none',
		'es:text-box-trim',
		'es:leading-none',
	],
	{
		variants: {
			size: {
				default: 'es:gap-5 es:rounded-9 es:icon:size-20',
				large: 'es:gap-6 es:rounded-11 es:icon:size-20',
			},
			hasIcon: { true: null, false: null },
			iconOnly: { true: null, false: null },
		},
		compoundVariants: [
			{ size: 'default', iconOnly: false, class: 'es:h-32 es:min-w-32' },
			{ size: 'default', iconOnly: true, class: 'es:size-32' },
			{ size: 'default', hasIcon: false, iconOnly: false, class: 'es:px-10' },
			{ size: 'default', hasIcon: true, iconOnly: false, class: 'es:px-8' },
			{ size: 'large', iconOnly: false, class: 'es:h-36 es:min-w-36' },
			{ size: 'large', iconOnly: true, class: 'es:size-36' },
			{ size: 'large', hasIcon: false, iconOnly: false, class: 'es:px-12' },
			{ size: 'large', hasIcon: true, iconOnly: false, class: 'es:px-10' },
		],
	},
);

type ButtonAppearance = {
	type: ButtonType;
	selected?: 'accent' | 'neutral' | 'quiet';
	disabled?: boolean;
	pending?: boolean;
};

export function getButtonAppearance({ type, selected, disabled, pending }: ButtonAppearance) {
	const active = !disabled && selected;
	const strongSelection = active === 'accent' || active === 'neutral';
	const filled = type === 'primary' || type === 'secondary' || strongSelection;

	return clsx(
		!disabled && !active && buttonStyles[type],
		strongSelection && 'es-button-selected es:bg-[oklch(from_var(--es-uic-button-seed)_55%_c_h)] es:text-white es:pressed:bg-[oklch(from_var(--es-uic-button-seed)_50%_c_h)]',
		active === 'neutral' && 'es-button-selected-neutral',
		active === 'quiet' && 'es:bg-[oklch(from_var(--es-uic-color-100)_l_calc(c*1.5)_h)] es:text-color-1400 es:pressed:bg-[oklch(from_var(--es-uic-color-200)_l_calc(c*1.5)_h)]',
		active === 'quiet' && type === 'outline' && 'es:inset-ring es:inset-ring-color-600',
		active === 'quiet' && type === 'ghost' && 'es:inset-ring es:inset-ring-color-600/15',
		disabled && 'es:text-gray-600',
		disabled && filled && 'es:bg-gray-300',
		disabled && type === 'outline' && 'es:inset-ring es:inset-ring-gray-400',
		!disabled && !pending && 'es:motion-safe:pressed:scale-98',
	);
}
