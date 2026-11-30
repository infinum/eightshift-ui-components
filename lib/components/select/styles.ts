import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { fieldFocus, fieldSizes, fieldSurface } from '../input-field/styles';
import { popoverSurface } from '../popover/styles';

export const selectPopoverClass = [popoverSurface, 'es:grid es:w-(--select-width) es:min-w-160 es:grid-cols-1 es:overflow-clip'];
const selectListBaseClass = 'es:flex es:h-full es:flex-col es:gap-px es:overflow-y-auto es:any-focus:outline-hidden';
export const selectListClass = clsx(selectListBaseClass, 'es:p-4');
export const searchableSelectListClass = clsx(selectListBaseClass, 'es:px-4 es:pt-2 es:pb-4');
export const selectSearchClass = clsx(
	fieldSurface,
	fieldFocus,
	fieldSizes.default,
	'es:peer es:m-4 es:w-full es:min-w-0 es:rounded-10! es:py-0 es:pe-36 es:text-13! es:font-normal es:font-roundness-100',
);

export const selectButtonClass = cva('es:group es:inline-block es:size-full es:overflow-x-clip es:text-start es:[--es-uic-container-label-inset:0px] es:any-focus:outline-hidden', {
	variants: {
		size: {
			small: ['es:min-h-32', 'es:px-10'],
			medium: ['es:min-h-36', 'es:px-12'],
			default: ['es:min-h-32', 'es:px-12'],
			large: ['es:min-h-48', 'es:px-16'],
		},
	},
	defaultVariants: {
		size: 'default',
	},
});

export const selectControlClass = cva(
	'es:relative es:flex es:items-center es:gap-px es:rounded-8 es:leading-none es:outline-color-900 es:has-[>button:first-child[data-focus-visible]]:outline-2 es:has-[>button:first-child[data-focus-visible]]:outline-offset-2 es:has-[>button:first-child[data-focus-visible]]:outline-solid es:forced-colors:outline-[Highlight]',
	{
		variants: {
			disabled: { true: 'es:bg-gray-300 es:text-gray-1000 es:forced-colors:text-[GrayText]', false: null },
			clearable: { true: 'es:pr-32', false: null },
			hasMinWidth: { true: 'es:min-w-192', false: null },
			inline: { false: 'es:w-fill', true: null },
			flat: { true: null, false: null },
		},
		compoundVariants: [
			{
				disabled: false,
				class: 'es:bg-gray-100 es:has-[>button:first-child:is([data-pressed],[aria-expanded=true])]:bg-gray-200',
			},
			{
				disabled: false,
				flat: false,
				class:
					'es:inset-shadow-[0_1px_light-dark(transparent,#ffffff26),0_-1px_light-dark(var(--es-uic-gray-400),var(--es-uic-gray-200)),0_0_0_1px_var(--es-uic-gray-300),0_2px_light-dark(#fffc,transparent),0_-8px_8px_-2px_light-dark(var(--es-uic-gray-200),transparent),0_8px_8px_-2px_light-dark(transparent,var(--es-uic-gray-200))] es:forced-colors:inset-shadow-none',
			},
			{ disabled: false, flat: true, class: 'es:inset-ring es:inset-ring-gray-300' },
		],
		defaultVariants: { disabled: false, flat: false, clearable: false, hasMinWidth: true, inline: false },
	},
);
