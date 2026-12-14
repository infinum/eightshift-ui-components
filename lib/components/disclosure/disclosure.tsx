import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Disclosure as AriaDisclosure, DisclosureGroup as AriaDisclosureGroup, DisclosureGroupStateContext, DisclosurePanel, Label } from 'react-aria-components';
import { dropdownCaret } from '../../icons/internal';
import { isString } from '../../utilities/es-dash';
import { AnimatedVisibility } from '../animated-visibility/animated-visibility';
import { Button } from '../button/button';
import { RichLabel } from '../rich-label/rich-label';
import type { Prettify } from '../../utilities/types';

type DisclosureProps = Omit<ComponentPropsWithoutRef<typeof AriaDisclosure>, 'children' | 'className' | 'isExpanded'> & {
	/** Icon to display in the label. */
	icon?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Subtitle to display. */
	subtitle?: ReactNode;
	/** Classes to pass to the container. */
	className?: string;
	/** Classes to pass to the inner content outer wrapper. */
	contentClassName?: string;
	/** Classes to pass to the inner content wrapper. */
	contentWrapClassName?: string;
	/** Classes to pass to the label. */
	labelClassName?: string;
	/** Classes to pass to the header (label + trigger). */
	headerClassName?: string;
	/** Content to render before the label, outside the label element. */
	leadingControl?: ReactNode;
	/** Actions to display in the panel header, left of the expand button. */
	actions?: ReactNode;
	/** If `true`, the actions are not hidden when the panel is expanded. Defaults to `false`. */
	keepActionsOnExpand?: boolean;
	/** If `true`, the expand button is disabled. */
	disabled?: boolean;
	/** Whether a standalone panel is initially open. Defaults to `false`. */
	open?: boolean;
	/** Function is called when the panel is opened or closed. */
	onOpenChange?: (value: boolean) => void;
	/** Props to pass to the header (label + trigger). */
	headerProps?: ComponentPropsWithoutRef<'div'>;
	/** Allows adding a custom open button. */
	customOpenButton?: (props: { open: boolean; toggleOpen: () => void; tooltip: string; disabled?: boolean }) => ReactNode;
	/** If `true`, component's border radius will not adapt to the surrounding components. */
	standalone?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	noFocusHandling?: boolean;
	children?: ReactNode;
};

/**
 * A component that allows hiding content in an expandable panel, to declutter the UI.
 *
 * @component
 * @param {DisclosureProps} props - Component props.
 *
 * @returns {JSX.Element} The Disclosure component.
 *
 * @example
 * <Disclosure label='My component'>
 * 	...
 * </Disclosure>
 */
export const Disclosure = (props: Prettify<DisclosureProps>) => {
	const {
		icon,
		label,
		subtitle,
		className,
		labelClassName,
		contentClassName,
		contentWrapClassName,
		headerClassName,
		leadingControl,
		actions,
		keepActionsOnExpand = false,
		disabled,
		noFocusHandling: _noFocusHandling,
		children,
		open = false,
		onOpenChange,
		onExpandedChange,
		customOpenButton,
		headerProps,
		standalone,
		hidden,
		...other
	} = props;

	const group = useContext(DisclosureGroupStateContext);
	const [openStandalone, setOpenStandalone] = useState(open);

	const wasOpen = useRef(open);
	const disabledStandalone = !group && Boolean(disabled || other.isDisabled);
	if (disabledStandalone && openStandalone) {
		setOpenStandalone(false);
	}

	useEffect(() => {
		const closedByDisable = disabledStandalone && wasOpen.current;
		wasOpen.current = openStandalone;
		if (closedByDisable) {
			onOpenChange?.(false);
			onExpandedChange?.(false);
		}
	}, [disabledStandalone, openStandalone, onOpenChange, onExpandedChange]);

	if (hidden) {
		return null;
	}

	return (
		<AriaDisclosure
			{...other}
			isExpanded={openStandalone}
			isDisabled={disabled || other.isDisabled}
			onExpandedChange={(nextOpen) => {
				if (!group) {
					setOpenStandalone(nextOpen);
				}
				onOpenChange?.(nextOpen);
				onExpandedChange?.(nextOpen);
			}}
			className={clsx('es:relative es:text-sm', group && 'es:data-expanded:not-last:pb-8', !standalone && 'es:group', _noFocusHandling && '', className)}
		>
			{({ isExpanded: isOpen, isDisabled, state }) => (
				<>
					<div
						className={clsx('es:flex es:items-center es:gap-4 es:py-4', headerClassName)}
						{...headerProps}
					>
						{leadingControl}
						<RichLabel
							icon={icon}
							label={label}
							subtitle={subtitle}
							className={clsx('es:grow', labelClassName)}
							labelClassName='es:font-medium'
							as={Label}
						/>

						{actions && !keepActionsOnExpand ? (
							<AnimatedVisibility
								visible={!isOpen}
								className='es:flex es:shrink-0 es:gap-4'
								transition='scaleFade'
								decreaseBounce
								noInitial
							>
								{actions}
							</AnimatedVisibility>
						) : null}

						{actions && keepActionsOnExpand ? <div className='es:flex es:shrink-0 es:gap-4'>{actions}</div> : null}

						{customOpenButton
							? customOpenButton({
									open: isOpen,
									toggleOpen: () => {
										if (!isDisabled) state.toggle();
									},
									tooltip: isOpen ? __('Close', 'eightshift-ui-components') : __('Open', 'eightshift-ui-components'),
									disabled: isDisabled,
								})
							: null}

						{!customOpenButton ? (
							<div className='es:grid es:size-32 es:shrink-0 es:place-items-center'>
								<Button
									slot='trigger'
									type='secondary'
									icon={dropdownCaret}
									tooltip={isOpen ? __('Close', 'eightshift-ui-components') : __('Open', 'eightshift-ui-components')}
									aria-label={isString(label) && label ? label : undefined}
									className={clsx(
										'es:size-26! es:rounded-full! es:duration-400 es:ease-spring-bouncier es:icon:size-16! es:icon:stroke-[1.6] es:icon:transition-plus',
										isOpen && 'es:icon:-scale-y-100 es:icon:text-gray-1000',
										!isOpen && 'es:icon:text-gray-900',
									)}
								/>
							</div>
						) : null}
					</div>

					<DisclosurePanel
						className={clsx(
							'es:h-(--disclosure-panel-height)',
							'es:-translate-y-8 es:opacity-0',
							isOpen && 'es:mb-4 es:translate-y-4 es:opacity-100 es:*:motion-preset-fade-sm es:*:motion-delay-75',
							'es:origin-top',
							'es:transition-plus-h',
							contentClassName,
						)}
					>
						<DisclosureGroupStateContext.Provider value={null}>
							<div className={clsx('es:flex es:flex-col es:gap-10 es:pb-12', isOpen && 'es:border-be es:border-gray-400/70', contentWrapClassName)}>{children}</div>
						</DisclosureGroupStateContext.Provider>
					</DisclosurePanel>
				</>
			)}
		</AriaDisclosure>
	);
};

type DisclosureGroupProps = Omit<ComponentPropsWithoutRef<typeof AriaDisclosureGroup>, 'className'> & {
	className?: string;
};

/** Group disclosures by id. Multiple panels can be open by default. */
export const DisclosureGroup = ({ allowsMultipleExpanded = true, className, ...props }: Prettify<DisclosureGroupProps>) => (
	<AriaDisclosureGroup
		{...props}
		allowsMultipleExpanded={allowsMultipleExpanded}
		className={clsx('es:space-y-3', className)}
	/>
);
