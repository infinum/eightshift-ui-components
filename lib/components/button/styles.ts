import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export type ButtonSize = 'small' | 'default' | 'large';
export type ButtonType = 'primary' | 'secondary' | 'ghost' | 'outline';

const quietButton = 'es:text-gray-1300 es:hover:bg-color-200 es:hover:text-color-1400 es:pressed:bg-color-200 es:pressed:text-color-1400';
const buttonStyles = {
	primary:
		'es:bg-color-100 es:text-color-1400 es:pressed:bg-color-200 es:[--es-uic-button-edge:var(--es-uic-color-300)] es:[--es-uic-button-shade:light-dark(var(--es-uic-color-400),var(--es-uic-color-200))] es:[--es-uic-button-inner:var(--es-uic-color-200)]',
	secondary:
		'es:bg-gray-100 es:text-gray-1400 es:pressed:bg-gray-200 es:[--es-uic-button-edge:var(--es-uic-gray-300)] es:[--es-uic-button-shade:light-dark(var(--es-uic-gray-400),var(--es-uic-gray-200))] es:[--es-uic-button-inner:var(--es-uic-gray-200)]',
	ghost: quietButton,
	outline: clsx(
		quietButton,
		'es:inset-ring es:inset-ring-gray-400 es:hover:inset-ring-color-500 es:focus-visible:inset-ring-color-500 es:aria-pressed:inset-ring-color-500 es:pressed:inset-ring-color-500',
	),
};
const buttonEdge = 'es:inset-ring es:inset-ring-(--es-uic-button-edge)';
const buttonDepth =
	'es:inset-shadow-[0_1px_light-dark(transparent,var(--es-uic-button-highlight)),0_-1px_var(--es-uic-button-shade),0_0_0_1px_var(--es-uic-button-edge),0_2px_light-dark(var(--es-uic-button-highlight),transparent),0_-8px_8px_-2px_light-dark(var(--es-uic-button-inner),transparent),0_8px_8px_-2px_light-dark(transparent,var(--es-uic-button-inner))] es:forced-colors:inset-shadow-none';
const selectedButton =
	'es:bg-[oklch(from_var(--es-uic-button-seed)_55%_c_h)] es:text-white es:pressed:bg-[oklch(from_var(--es-uic-button-seed)_50%_c_h)] es:[--es-uic-button-edge:oklch(from_var(--es-uic-button-seed)_50%_c_h)] es:[--es-uic-button-shade:light-dark(oklch(from_var(--es-uic-button-seed)_30%_c_h),var(--es-uic-button-edge))] es:[--es-uic-button-inner:light-dark(var(--es-uic-button-edge),#fff3)] es:[--es-uic-button-highlight:light-dark(#fff3,#fff6)]';

export const buttonLayout = cva(
	[
		'es:font-normal es:font-roundness-100',
		'es:flex es:items-center es:justify-center',
		'es:text-13 es:transition-plus es:duration-300 es:ease-spring-smooth',
		'es:outline-color-900 es:outline-none es:focus-visible:outline-2 es:focus-visible:outline-offset-2 es:focus-visible:outline-solid es:forced-colors:outline-[Highlight]',
		'es:text-box-trim',
		'es:leading-none',
		'es:btn-group-h:not-first:rounded-l-4',
		'es:btn-group-h:not-last:rounded-r-4',
		'es:btn-group-v:not-first:rounded-t-4',
		'es:btn-group-v:not-last:rounded-b-4',
	],
	{
		variants: {
			size: {
				small: 'es:gap-3 es:rounded-7',
				default: 'es:gap-5 es:rounded-9 es:icon:size-20',
				large: 'es:gap-6 es:rounded-11 es:icon:size-20',
			},
			hasIcon: { true: null, false: null },
			iconOnly: { true: null, false: null },
		},
		compoundVariants: [
			{ size: 'small', iconOnly: false, class: 'es:h-32 es:min-w-32' },
			{ size: 'small', iconOnly: true, class: 'es:size-32 es:icon:size-20' },
			{ size: 'small', hasIcon: false, iconOnly: false, class: 'es:px-8 es:icon:size-20' },
			{ size: 'small', hasIcon: true, iconOnly: false, class: 'es:px-6 es:icon:size-16' },
			{ size: 'default', iconOnly: false, class: 'es:h-32 es:min-w-32' },
			{ size: 'default', iconOnly: true, class: 'es:size-32' },
			{ size: 'default', hasIcon: false, iconOnly: false, class: 'es:px-10' },
			{ size: 'default', hasIcon: true, iconOnly: false, class: 'es:px-8' },
			{ size: 'large', iconOnly: false, class: 'es:h-40 es:min-w-40' },
			{ size: 'large', iconOnly: true, class: 'es:size-40' },
			{ size: 'large', hasIcon: false, iconOnly: false, class: 'es:px-12' },
			{ size: 'large', hasIcon: true, iconOnly: false, class: 'es:px-10' },
		],
	},
);

type ButtonAppearance = {
	type: ButtonType;
	selected?: 'accent' | 'neutral' | 'quiet';
	disabled?: boolean;
	flat?: boolean;
	pending?: boolean;
};

export function getButtonAppearance({ type, selected, disabled, flat, pending }: ButtonAppearance) {
	const active = !disabled && selected;
	const strongSelection = active === 'accent' || active === 'neutral';
	const filled = type === 'primary' || type === 'secondary' || strongSelection;

	return clsx(
		!disabled && !active && buttonStyles[type],
		strongSelection && selectedButton,
		active === 'neutral' && 'es:[--es-uic-button-seed:var(--es-uic-gray-1000)]',
		active === 'accent' && 'es:[--es-uic-button-seed:var(--es-uic-color-1000)]',
		active === 'quiet' && 'es:bg-[oklch(from_var(--es-uic-color-100)_l_calc(c*1.5)_h)] es:text-color-1400 es:pressed:bg-[oklch(from_var(--es-uic-color-200)_l_calc(c*1.5)_h)]',
		active === 'quiet' && type === 'outline' && 'es:inset-ring es:inset-ring-color-600',
		active === 'quiet' && type === 'ghost' && 'es:inset-ring es:inset-ring-color-600/15',
		'es:forced-colors:forced-color-adjust-none es:forced-colors:before:hidden',
		active && 'es:forced-colors:bg-[Highlight]! es:forced-colors:text-[HighlightText]! es:forced-colors:inset-ring es:forced-colors:inset-ring-[Highlight]!',
		!active && 'es:forced-colors:bg-[ButtonFace]! es:forced-colors:text-[ButtonText]! es:forced-colors:disabled:text-[GrayText]!',
		type !== 'ghost' && !active && 'es:forced-colors:inset-ring es:forced-colors:inset-ring-[ButtonBorder]! es:forced-colors:disabled:inset-ring-[GrayText]!',
		type === 'ghost' && !active && !disabled && 'es:forced-colors:inset-ring-[ButtonBorder] es:forced-colors:hover:inset-ring es:forced-colors:pressed:inset-ring',
		disabled && 'es:text-gray-600',
		disabled && filled && 'es:bg-gray-300',
		disabled && type === 'outline' && 'es:inset-ring es:inset-ring-gray-400',
		!disabled && !pending && 'es:motion-safe:pressed:scale-99',
		!disabled && filled && !active && 'es:[--es-uic-button-highlight:light-dark(#fffc,#ffffff26)]',
		!disabled && filled && flat && buttonEdge,
		!disabled && filled && !flat && buttonDepth,
	);
}
