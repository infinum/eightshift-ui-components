import { clsx } from 'clsx';
import { type ReactNode } from 'react';
import { checkSquare, componentGeneric, errorCircle, info, warning } from '../../icons/internal';
import type { Prettify } from '../../utilities/types';

type NoticeType = 'info' | 'success' | 'warning' | 'error' | 'placeholder' | 'default';

type NoticeStyle = {
	icon?: ReactNode;
	className: string;
	iconColorClassName: string;
	textColorClassName: string;
	subtitleColorClassName: string;
	selectionClassName: string;
};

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

	const styles = {
		info: {
			icon: info,
			className: 'es:inset-ring-blue-600/15 es:shadow-blue-800/5 es:from-blue-400/2 es:to-blue-600/5 es:inset-shadow-blue-500/10',
			iconColorClassName: 'es:text-status-blue-600',
			textColorClassName: 'es:text-status-blue-600',
			subtitleColorClassName: 'es:text-status-blue-950/55',
			selectionClassName: 'es:selection:bg-status-blue-100 es:selection:text-status-blue-700',
		},
		success: {
			icon: checkSquare,
			className: 'es:inset-ring-green-800/15 es:shadow-green-800/5 es:from-green-400/2 es:to-green-600/5 es:inset-shadow-green-500/10',
			iconColorClassName: 'es:text-status-green-600',
			textColorClassName: 'es:text-status-green-600',
			subtitleColorClassName: 'es:text-status-green-950/55',
			selectionClassName: 'es:selection:bg-status-green-100 es:selection:text-status-green-700',
		},
		warning: {
			icon: warning,
			className: 'es:inset-ring-orange-800/15 es:shadow-orange-800/5 es:from-orange-400/2 es:to-orange-600/5 es:inset-shadow-orange-500/10',
			iconColorClassName: 'es:text-status-orange-600',
			textColorClassName: 'es:text-status-orange-600',
			subtitleColorClassName: 'es:text-status-orange-950/55',
			selectionClassName: 'es:selection:bg-status-orange-100 es:selection:text-status-orange-700',
		},
		error: {
			icon: errorCircle,
			className: 'es:inset-ring-red-800/15 es:shadow-red-800/5 es:from-red-400/2 es:to-red-600/5 es:inset-shadow-red-500/10',
			iconColorClassName: 'es:text-status-red-600',
			textColorClassName: 'es:text-status-red-700',
			subtitleColorClassName: 'es:text-status-red-950/55',
			selectionClassName: 'es:selection:bg-status-red-100 es:selection:text-status-red-700',
		},
		placeholder: {
			icon: componentGeneric,
			className: 'es:inset-ring-indigo-700/15 es:shadow-indigo-800/5 es:from-indigo-400/2 es:to-indigo-600/5 es:inset-shadow-indigo-500/10',
			iconColorClassName: 'es:text-status-indigo-600',
			textColorClassName: 'es:text-status-indigo-600',
			subtitleColorClassName: 'es:text-status-indigo-900/55',
			selectionClassName: 'es:selection:bg-status-indigo-100 es:selection:text-status-indigo-700',
		},
		default: {
			className: 'es:inset-ring-gray-1100/10 es:shadow-gray-1200/5 es:from-gray-500/2 es:to-gray-1000/5 es:inset-shadow-gray-900/10',
			iconColorClassName: 'es:text-gray-900',
			textColorClassName: 'es:text-gray-900',
			subtitleColorClassName: 'es:text-gray-1200/50',
			selectionClassName: 'es:selection:bg-color-200 es:selection:text-color-1100',
		},
	} satisfies Record<NoticeType, NoticeStyle>;
	const currentStyle: NoticeStyle = styles[type];

	return (
		<div
			className={clsx(
				'es:grid es:grid-cols-[auto_1fr] es:grid-rows-[auto_auto]',
				'es:rounded-xl',
				'es:bg-canvas',
				'es:inset-ring',
				'es:bg-linear-to-b es:from-35%',
				'es:inset-shadow-sm',
				flat ? 'es:shadow-2xs' : 'es:shadow-sm',
				currentStyle.className,
				'es:icon:shrink-0',
				'es:selection:p-2',
				currentStyle.selectionClassName,
				icon || currentStyle.icon ? 'es:gap-x-2 es:py-3 es:pr-3 es:pl-2.5' : 'es:px-3.5 es:py-3',
				className,
			)}
		>
			{(icon || currentStyle.icon) && (
				<div
					className={clsx(
						'es:col-span-1 es:col-start-1 es:row-span-2 es:row-start-1 es:shrink-0 es:icon:size-6',
						alignIconToTitle ? 'es:self-baseline' : 'es:self-center-safe',
						currentStyle.iconColorClassName,
					)}
				>
					{icon ?? currentStyle.icon}
				</div>
			)}

			{label && (
				<span
					className={clsx(
						'es:col-span-2 es:col-start-2 es:text-14 es:text-balance',
						subtitle ? 'es:self-end' : 'es:row-span-2 es:self-center-safe',
						'es:font-normal es:font-roundness-100',
						currentStyle.textColorClassName,
					)}
				>
					{label}
				</span>
			)}

			{subtitle && (
				<span
					className={clsx(
						'es:col-span-2 es:col-start-2 es:pt-0.75 es:text-xs es:text-balance',
						'es:font-normal es:font-roundness-0',
						currentStyle.subtitleColorClassName,
						label ? 'es:self-start' : 'es:row-span-2 es:self-center-safe',
					)}
				>
					{subtitle}
				</span>
			)}
		</div>
	);
};
