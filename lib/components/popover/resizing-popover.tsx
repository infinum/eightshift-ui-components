import { useEffect, useRef, type ReactNode } from 'react';
import { Popover, type PopoverProps } from 'react-aria-components';

type ResizingPopoverProps = Omit<PopoverProps, 'children'> & { children: ReactNode; contentClassName: string; animateHeight: boolean };

export function ResizingContent({ children, className, enabled = true }: { children: ReactNode; className?: string; enabled?: boolean }) {
	const frameRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const frame = frameRef.current;
		const content = contentRef.current;
		const view = frame?.ownerDocument.defaultView;
		if (!enabled || !frame || !content || !view?.ResizeObserver || !frame.animate) return undefined;

		const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)');
		let height = view.getComputedStyle(frame).visibility === 'visible' ? content.offsetHeight : undefined;
		let animation: Animation | undefined;
		const stop = () => {
			animation?.cancel();
			animation = undefined;
		};
		const onMotionChange = () => {
			if (reducedMotion.matches) stop();
		};

		// Measure the inner content, not the animated frame, to avoid restarting on every animation tick.
		const observer = new view.ResizeObserver(() => {
			if (view.getComputedStyle(frame).visibility !== 'visible') {
				stop();
				return;
			}

			const next = content.offsetHeight;
			if (next === height) return;

			const previous = animation?.playState === 'running' ? frame.offsetHeight : height;
			height = next;
			stop();
			if (reducedMotion.matches || previous === undefined || previous === next || frame.closest('[data-entering], [data-exiting]')) return;

			const spring = view.getComputedStyle(frame).getPropertyValue('--motion-spring-snappy').trim();
			const easing = CSS.supports('animation-timing-function', spring) ? spring : 'ease-out';
			animation = frame.animate(
				[
					{ height: `${previous}px`, overflow: 'clip' },
					{ height: `${next}px`, overflow: 'clip' },
				],
				{ duration: 220, easing },
			);
		});
		observer.observe(content);
		reducedMotion.addEventListener('change', onMotionChange);

		return () => {
			observer.disconnect();
			reducedMotion.removeEventListener('change', onMotionChange);
			stop();
		};
	}, [enabled]);

	return (
		<div
			ref={frameRef}
			className={className ? 'es:max-h-[inherit] es:overflow-clip' : 'es:flow-root'}
		>
			<div
				ref={contentRef}
				className={className}
			>
				{children}
			</div>
		</div>
	);
}

export const ResizingPopover = ({ children, contentClassName, animateHeight, ...props }: ResizingPopoverProps) => (
	<Popover {...props}>
		<ResizingContent
			className={contentClassName}
			enabled={animateHeight}
		>
			{children}
		</ResizingContent>
	</Popover>
);
