import { clsx } from 'clsx';

export const sliderTrackSurface = (active: boolean, disabled: boolean) =>
	clsx(
		'es:rounded-full es:forced-colors:outline es:forced-colors:outline-[CanvasText]',
		disabled && !active && 'es:bg-gray-300',
		disabled && active && 'es:bg-gray-500',
		!disabled && active && 'es:bg-color-900',
		!disabled && !active && 'es:bg-[light-dark(var(--es-uic-gray-300),oklch(22%_0_0))]',
		!disabled &&
			!active &&
			'es:shadow-[0_1px_light-dark(white,transparent)] es:inset-shadow-[0_-1px_light-dark(transparent,var(--es-uic-gray-400)),0_0_0_1px_light-dark(var(--es-uic-gray-500),var(--es-uic-gray-200)),0_1px_3px_light-dark(#0002,#000)] es:forced-colors:shadow-none es:forced-colors:inset-shadow-none',
		!disabled && active && 'es:inset-shadow-[0_1px_2px_#0003] es:forced-colors:inset-shadow-none',
	);

export const sliderThumbSurface = (disabled: boolean) =>
	clsx(
		'es:z-20 es:size-22 es:shrink-0 es:rounded-full es:outline-hidden es:outline-offset-2 es:outline-color-900 es:focus-visible:outline-2 es:focus-visible:outline-solid',
		'es:forced-colors:border es:forced-colors:border-[ButtonText] es:forced-colors:shadow-none es:forced-colors:inset-shadow-none es:forced-colors:outline-[Highlight]',
		disabled && 'es:bg-canvas es:inset-ring es:inset-ring-gray-300 es:forced-colors:border-[GrayText] es:forced-colors:inset-ring-0',
		!disabled &&
			'es:cursor-grab es:bg-[light-dark(oklch(from_var(--es-uic-color-900)_98%_calc(c/2)_h),var(--es-uic-color-100))] es:dragging:cursor-grabbing es:dragging:bg-[light-dark(oklch(from_var(--es-uic-color-900)_95%_calc(c*0.6)_h),var(--es-uic-color-200))]',
		!disabled &&
			'es:shadow-[0_1px_4px_#0000004d] es:inset-shadow-[0_0_0_1px_var(--es-uic-color-900),0_2px_light-dark(white,#fff4),0_-4px_2px_light-dark(oklch(from_var(--es-uic-color-900)_30%_c_h/0.08),#0004)]',
	);
