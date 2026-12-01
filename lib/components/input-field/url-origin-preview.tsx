import { clsx } from 'clsx';
import { useSyncExternalStore, type ReactNode } from 'react';

const subscribe = () => () => {};
const getOrigin = () => (/^https?:$/.test(window.location.protocol) ? window.location.origin : '');
const getServerOrigin = () => '';

export const UrlOriginPreview = ({
	value,
	enabled,
	hideOrigin,
	className,
	children,
}: {
	value: string;
	enabled: boolean;
	hideOrigin: boolean;
	className?: string;
	children: ReactNode;
}) => {
	const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
	const suffix = value.slice(origin.length);
	const showPreview = enabled && Boolean(origin) && value.startsWith(origin) && (!suffix || /^[/?#]/.test(suffix));

	return (
		<div
			className={clsx(
				'es:group/url-preview es:relative es:w-fill es:min-w-0',
				showPreview && 'es:not-forced-colors:not-focus-within:[&>input]:[-webkit-text-fill-color:transparent]',
			)}
		>
			{children}
			{showPreview && (
				<div
					aria-hidden='true'
					className={clsx(
						className,
						'es:pointer-events-none es:absolute es:inset-0 es:flex es:items-center es:overflow-hidden es:bg-transparent! es:whitespace-pre es:shadow-none! es:inset-shadow-none! es:group-focus-within/url-preview:hidden es:forced-colors:hidden',
					)}
				>
					<span className='es:min-w-0 es:overflow-hidden'>
						<span
							className={clsx(
								'es:inline-grid es:align-bottom',
								hideOrigin &&
									'es:grid-cols-[0fr] es:opacity-0 es:group-hover/url-preview:grid-cols-[1fr] es:group-hover/url-preview:opacity-70 es:motion-safe:transition-[grid-template-columns,opacity] es:motion-safe:duration-200',
								!hideOrigin && 'es:opacity-70',
							)}
						>
							<span className='es:min-w-0 es:overflow-hidden'>{origin}</span>
						</span>
						{hideOrigin && <span className='es:text-color-1200 es:opacity-70 es:group-hover/url-preview:hidden'>⋯</span>}
						{hideOrigin && !suffix && '/'}
						{suffix}
					</span>
				</div>
			)}
		</div>
	);
};
