import { clsx } from 'clsx';
import { type ReactNode } from 'react';
import { checkSquare, componentGeneric, errorCircle, info, warning } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';

type NoticeType = 'info' | 'success' | 'warning' | 'error' | 'placeholder' | 'default';

const noticeStyles = {
	info: { icon: info, className: 'es:[--es-uic-notice-accent:var(--es-uic-status-blue-700)] es:[--es-uic-notice-tint:var(--es-uic-status-blue-100)]' },
	success: { icon: checkSquare, className: 'es:[--es-uic-notice-accent:var(--es-uic-status-green-700)] es:[--es-uic-notice-tint:var(--es-uic-status-green-100)]' },
	warning: { icon: warning, className: 'es:[--es-uic-notice-accent:var(--es-uic-status-orange-700)] es:[--es-uic-notice-tint:var(--es-uic-status-orange-100)]' },
	error: { icon: errorCircle, className: 'es:[--es-uic-notice-accent:var(--es-uic-status-red-700)] es:[--es-uic-notice-tint:var(--es-uic-status-red-100)]' },
	placeholder: { icon: componentGeneric, className: 'es:[--es-uic-notice-accent:var(--es-uic-status-indigo-700)] es:[--es-uic-notice-tint:var(--es-uic-status-indigo-100)]' },
	default: {
		icon: undefined,
		className: 'es:[--es-uic-notice-accent:var(--es-uic-gray-1300)] es:[--es-uic-notice-tint:light-dark(var(--es-uic-gray-200),var(--es-uic-gray-400))]',
	},
} satisfies Record<NoticeType, { icon?: ReactNode; className: string }>;

type NoticeProps = {
	/** Icon to display within the notice. */
	icon?: ReactNode;
	/** The label of the notice. */
	label?: string;
	/** The subtitle of the notice. */
	subtitle?: string;
	/** Classes to pass to the notice. */
	className?: string;
	/** The type of the notice. Defaults to `'default'`. */
	type?: NoticeType;
	/** If `true`, the icon will be aligned to the first row of title, instead of vertically centered. Defaults to `false`. */
	alignIconToTitle?: boolean;
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

/**
 * A simple notice component.
 *
 * @component
 * @param {NoticeProps} props - Component props.
 *
 * @returns {JSX.Element} The Notice component.
 *
 * @example
 * <Notice label='This is a notice' />
 */
export const Notice = (props: Prettify<NoticeProps>) => {
	const { icon, label, subtitle, className, type = 'default', alignIconToTitle = false, flat, hidden } = props;

	if (hidden) {
		return null;
	}

	const currentStyle = noticeStyles[type];
	const noticeIcon = icon ?? currentStyle.icon;

	return (
		<div
			className={clsx(
				'es:flex es:items-center es:gap-10 es:rounded-12 es:p-12 es:inset-ring es:inset-ring-(--es-uic-notice-accent)/22',
				'es:bg-[color-mix(in_oklab,var(--es-uic-canvas),var(--es-uic-notice-tint)_45%)] es:forced-colors:bg-[Canvas] es:forced-colors:outline es:forced-colors:outline-[CanvasText]',
				'es:selection:bg-(--es-uic-notice-tint) es:selection:text-gray-1400',
				!flat && 'es:shadow-xs es:shadow-black/5 es:forced-colors:shadow-none',
				currentStyle.className,
				className,
			)}
		>
			{noticeIcon && (
				<div
					className={clsx(
						'es:grid es:size-32 es:shrink-0 es:place-items-center es:rounded-8 es:bg-(--es-uic-notice-tint) es:text-(--es-uic-notice-accent) es:icon:size-20',
						alignIconToTitle && 'es:self-start',
					)}
				>
					{noticeIcon}
				</div>
			)}

			{(label || subtitle) && (
				<div className='es:flex es:min-w-0 es:flex-col es:gap-2 es:wrap-break-word'>
					{label && <span className='es:text-14/18 es:font-medium es:text-(--es-uic-notice-accent) es:font-roundness-100'>{label}</span>}
					{subtitle && <span className='es:text-13/18 es:text-gray-1100'>{subtitle}</span>}
				</div>
			)}
		</div>
	);
};
