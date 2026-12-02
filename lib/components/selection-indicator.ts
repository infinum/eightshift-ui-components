import { clsx } from 'clsx';

type IndicatorState = {
	isDisabled: boolean;
	isInvalid: boolean;
	isPressed: boolean;
	isFocusVisible: boolean;
};

export function selectionIndicator({ isDisabled, isInvalid, isPressed, isFocusVisible }: IndicatorState, active: boolean) {
	return clsx(
		'es:box-border es:grid es:size-18 es:shrink-0 es:place-items-center es:outline-offset-2 es:outline-color-900 es:transition-plus es:duration-200 es:motion-reduce:transition-none',
		isFocusVisible && 'es:outline-2 es:outline-solid',
		isPressed && !isDisabled && 'es:motion-safe:scale-98',
		isDisabled && 'es:border-gray-400 es:bg-canvas es:text-gray-600',
		!isDisabled && !active && 'es:bg-gray-100',
		!isDisabled && !active && !isInvalid && 'es:[--es-uic-indicator-border:var(--es-uic-gray-800)]',
		!isDisabled && !active && isInvalid && 'es:[--es-uic-indicator-border:var(--es-uic-status-red-700)]',
		!isDisabled &&
			active &&
			!isInvalid &&
			'es:border-0 es:bg-[oklch(from_var(--es-uic-color-1000)_55%_c_h)] es:text-white es:[--es-uic-indicator-border:oklch(from_var(--es-uic-color-1000)_55%_c_h)]',
		!isDisabled && active && isInvalid && 'es:border-red-900/25 es:bg-red-700 es:text-white',
		'es:border-solid',
		(isDisabled || (active && isInvalid)) && 'es:border',
		!isDisabled &&
			!active &&
			'es:border-0 es:inset-shadow-[0_0_0_1px_var(--es-uic-indicator-border),0_2px_0_light-dark(#fff,#fff6),0_-4px_2px_light-dark(oklch(30%_0_0/0.08),transparent),0_3px_2px_light-dark(transparent,#ffffff1a)]',
		!isDisabled &&
			active &&
			!isInvalid &&
			'es:inset-shadow-[0_-1px_0_oklch(from_var(--es-uic-indicator-border)_45%_c_h),0_0_0_1px_var(--es-uic-indicator-border),0_2px_0_light-dark(#fff5,#fff8)]',
		!isDisabled && active && isInvalid && 'es:inset-shadow-[0_1px_0_light-dark(#fff5,#fff8),0_-1px_0_light-dark(#0004,transparent),0_3px_2px_light-dark(transparent,#ffffff1f)]',
	);
}
