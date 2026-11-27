import { cva } from 'class-variance-authority';

export const selectButtonClass = cva('es:group es:inline-block es:size-full es:overflow-x-clip es:text-start es:any-focus:outline-hidden', {
	variants: {
		size: {
			small: ['es:min-h-32', 'es:px-10'],
			medium: ['es:min-h-36', 'es:px-12'],
			default: ['es:min-h-40', 'es:px-12'],
			large: ['es:min-h-48', 'es:px-16'],
		},
	},
	defaultVariants: {
		size: 'default',
	},
});

export const selectControlClass = cva(
	[
		'es:relative',
		'es:flex es:items-center es:gap-px',
		'es:leading-none',
		'es:rounded-lg es:group-open:rounded-2xl es:hover:rounded-xl es:has-focus-visible:rounded-2xl',
		'es:transition-plus',
		'es:any-focus:outline-hidden',
		'es:inset-ring',
		'es:has-focus-visible:ring-2 es:has-focus-visible:ring-color-900/30',
		'es:has-focus-visible:text-color-1600 es:has-focus-visible:inset-ring-color-900',
		'es:focus:placeholder:text-gray-500',
	],
	{
		variants: {
			disabled: {
				false: 'es:selection:bg-gray-200 es:selection:text-color-1200',
				true: 'es:selection:bg-gray-300 es:selection:text-gray-1000',
			},
			clearable: {
				true: 'es:pr-32',
				false: null,
			},
			hasMinWidth: {
				true: 'es:min-w-192',
				false: null,
			},
			inline: {
				false: 'es:w-fill',
				true: null,
			},
			flat: {
				true: null,
				false: null,
			},
			readOnly: {
				true: null,
				false: null,
			},
			size: {
				small: null,
				medium: null,
				default: null,
				large: null,
			},
		},
		compoundVariants: [
			{
				flat: false,
				disabled: false,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-b es:from-gray-200/0 es:from-25% es:to-gray-200/50',
					'es:hover:from-gray-200/0 es:hover:to-gray-200/50',
					'es:inset-ring-gray-500/50 es:hover:inset-ring-gray-400 es:focus:inset-ring-gray-500',
					'es:inset-shadow-sm es:inset-shadow-gray-200/50',
					'es:hover:placeholder:text-gray-500',
					'es:placeholder:text-gray-500',
					'es:shadow-xs es:shadow-black/5',
				],
			},
			{
				flat: true,
				disabled: false,
				class: [
					'es:inset-ring-gray-200',
					'es:focus:text-color-1600',
					'es:placeholder:text-gray-900/80',
					'es:bg-gray-200 es:focus:bg-gray-100',
					'es:inset-ring-gray-300/15 es:hover:inset-ring-gray-300/65 es:focus:inset-ring-gray-300',
				],
			},
			{
				disabled: true,
				class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-300'],
			},
			{
				readOnly: true,
				flat: false,
				class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-400'],
			},
			{
				readOnly: true,
				flat: true,
				class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-400/60'],
			},
		],
		defaultVariants: {
			disabled: false,
			flat: false,
			size: 'default',
			clearable: false,
			hasMinWidth: true,
			inline: false,
			readOnly: false,
		},
	},
);
