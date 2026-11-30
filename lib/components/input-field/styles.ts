export const fieldPlaceholder = 'es:placeholder:text-gray-1000 es:disabled:placeholder:text-gray-700';

export const fieldSurface = [
	'es:box-border es:rounded-8 es:border-none! es:bg-(--es-uic-field-bg,light-dark(var(--es-uic-canvas),oklch(22%_0_0))) es:text-(--es-uic-field-text,var(--es-uic-gray-1400)) es:outline-hidden',
	'es:inset-shadow-[0_0_0_1px_var(--es-uic-field-invalid-ring,transparent),0_-1px_var(--es-uic-field-highlight,light-dark(transparent,var(--es-uic-gray-400))),0_0_0_1px_var(--es-uic-field-edge,light-dark(var(--es-uic-gray-400),var(--es-uic-gray-200))),0_2px_4px_var(--es-uic-field-light-shade,light-dark(#00000026,transparent)),0_1px_6px_var(--es-uic-field-dark-shade,light-dark(transparent,#000))]',
	'es:shadow-[0_1px_light-dark(var(--es-uic-canvas),transparent)] es:forced-colors:shadow-none',
	fieldPlaceholder,
	'es:selection:bg-color-300 es:selection:text-color-1600 es:no-webkit-highlight',
	'es:aria-invalid:[--es-uic-field-invalid-ring:var(--es-uic-status-red-700)] es:forced-colors:outline es:forced-colors:outline-[CanvasText] es:forced-colors:inset-shadow-none',
];

export const fieldFocus =
	'es:outline-color-900 es:focus-visible:outline-2 es:focus-visible:outline-offset-2 es:focus-visible:outline-solid es:forced-colors:focus-visible:outline-[Highlight]';

export const fieldDisabled =
	'es:[--es-uic-field-bg:transparent] es:[--es-uic-field-text:var(--es-uic-gray-700)] es:[--es-uic-field-edge:var(--es-uic-gray-300)] es:[--es-uic-field-highlight:transparent] es:[--es-uic-field-light-shade:transparent] es:[--es-uic-field-dark-shade:transparent] es:shadow-none es:forced-colors:outline-solid es:forced-colors:outline-[GrayText]';

export const fieldSizes = {
	small: 'es:min-h-30 es:ps-9 es:pe-10',
	medium: 'es:min-h-32 es:ps-11 es:pe-12',
	default: 'es:min-h-32 es:ps-11 es:pe-12',
	large: 'es:min-h-42 es:ps-15 es:pe-16',
};
