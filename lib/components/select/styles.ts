import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { fieldSizes } from '../input-field/styles';
import { suggestionPopoverWidth } from '../popover/styles';

export const selectPopoverClass = ['es:font-sans es:popover-surface', suggestionPopoverWidth, 'es:w-(--select-width)'];
const selectListBaseClass = 'es:flex es:h-full es:flex-col es:gap-px es:overflow-y-auto es:any-focus:outline-hidden';
export const selectListClass = clsx(selectListBaseClass, 'es:p-4');
export const searchableSelectListClass = clsx(selectListBaseClass, 'es:px-4 es:pt-2 es:pb-4');
// Match the compact empty state (29px icon + 16px padding) and list padding (6px).
export const asyncSelectLoadingClass = 'es:grid es:min-h-51 es:place-items-center es:p-4';
export const selectSearchClass = clsx(
	'es:field-surface',
	'es:focus-highlight',
	fieldSizes.default,
	'es:peer es:m-4 es:w-full es:min-w-0 es:rounded-10! es:py-0 es:pe-36 es:text-13! es:font-normal es:native-search-cancel:hidden',
);

export const selectButtonClass = cva('es:group es:inline-block es:size-full es:min-w-0 es:overflow-x-clip es:text-start es:any-focus:outline-hidden', {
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
	'es:relative es:flex es:items-center es:gap-px es:rounded-8 es:leading-none es:outline-color-900 es:has-[>button:first-child[data-focus-visible]]:outline-2 es:has-[>button:first-child[data-focus-visible]]:outline-offset-2 es:has-[>button:first-child[data-focus-visible]]:outline-solid',
	{
		variants: {
			disabled: { true: 'es:bg-gray-300 es:text-gray-1000', false: null },
			hasReorder: { true: 'es:pr-32', false: null },
			hasMinWidth: { true: 'es:min-w-192', false: null },
			inline: { false: 'es:w-fill', true: null },
		},
		compoundVariants: [
			{
				disabled: false,
				class: 'es:bg-gray-100 es:has-[>button:first-child:is([data-pressed],[aria-expanded=true])]:bg-gray-200',
			},
			{
				disabled: false,
				class: 'es-control-neutral-shadow',
			},
		],
		defaultVariants: { disabled: false, hasReorder: false, hasMinWidth: true, inline: false },
	},
);
