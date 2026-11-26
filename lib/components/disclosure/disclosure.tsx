import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode, useContext, useState } from 'react';
import { Disclosure as AriaDisclosure, DisclosureGroup as AriaDisclosureGroup, DisclosureGroupStateContext, DisclosurePanel, Label } from 'react-aria-components';
import { dropdownCaretAlt } from '../../icons/internal';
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
	/** If `true`, component will look more flat. Useful for nested layer of controls. */
	flat?: boolean;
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
		flat,
		hidden,
		...other
	} = props;

	const group = useContext(DisclosureGroupStateContext);
	const [openStandalone, setOpenStandalone] = useState(open);

	if (!group && openStandalone && disabled) {
		setOpenStandalone(false);
	}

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
			className={clsx('es:text-sm', !standalone && 'es:group', _noFocusHandling && '', className)}
		>
			{({ isExpanded: isOpen, isDisabled, state }) => (
				<>
					<div
						className={clsx(
							'es:flex es:items-center es:gap-1 es:py-1 es:pr-1.25 es:pl-2.5',
							standalone && 'es:rounded-xl',
							!standalone && 'es:rounded-md es:group-first:rounded-t-xl es:group-after-current:rounded-t-xl',
							'es:inset-ring',
							'es:inset-shadow-xs',
							isOpen && 'es:bg-surface-100 es:inset-shadow-surface-100/30 es:inset-ring-surface-300/75',
							isOpen && 'es:rounded-t-xl es:rounded-b-md',
							!isOpen && 'es:bg-white es:bg-linear-to-b es:from-secondary-100/5 es:from-25% es:to-secondary-300/10 es:inset-shadow-secondary-200/50 es:inset-ring-secondary-300/45',
							!isOpen && !standalone && 'es:rounded-b-md es:group-last:rounded-b-xl es:group-before-current:rounded-b-xl',
							!flat && 'es:shadow-xs es:shadow-black/5',
							'es:transition-plus es:duration-200 es:motion-ease-spring-bouncy',
							headerClassName,
						)}
						{...headerProps}
					>
						{leadingControl}
						<RichLabel
							icon={icon}
							label={label}
							subtitle={subtitle}
							className={clsx('es:grow', labelClassName)}
							as={Label}
						/>

						{actions && !keepActionsOnExpand ? (
							<AnimatedVisibility
								visible={!isOpen}
								className='es:flex es:shrink-0 es:gap-1'
								transition='scaleFade'
								decreaseBounce
								noInitial
							>
								{actions}
							</AnimatedVisibility>
						) : null}

						{actions && keepActionsOnExpand ? <div className='es:flex es:shrink-0 es:gap-1'>{actions}</div> : null}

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
							<Button
								slot='trigger'
								type='ghost'
								icon={dropdownCaretAlt}
								tooltip={isOpen ? __('Close', 'eightshift-ui-components') : __('Open', 'eightshift-ui-components')}
								aria-label={isString(label) && label ? label : undefined}
								className={clsx(
									'es:duration-400 es:ease-spring-bouncier es:icon:transition-plus',
									isOpen && 'es:icon:-scale-y-100 es:icon:text-surface-600',
									!isOpen && 'es:icon:text-secondary-500',
								)}
								size='small'
							/>
						) : null}
					</div>

					<DisclosurePanel
						className={clsx(
							'es:h-(--disclosure-panel-height)',
							'es:-translate-y-2 es:opacity-0',
							!isOpen && 'es:rounded-t-xl',
							isOpen && 'es:mb-1 es:translate-y-1 es:rounded-t-md es:opacity-100 es:*:motion-preset-fade-sm es:*:motion-delay-75',
							'es:origin-top',
							'es:rounded-b-xl es:bg-white es:inset-ring es:inset-ring-surface-200',
							'es:inset-shadow-sm es:inset-shadow-accent-600/5',
							!flat && 'es:shadow-xs es:shadow-black/5',
							'es:transition-plus-h',
							contentClassName,
						)}
					>
						<DisclosureGroupStateContext.Provider value={null}>
							<div className={clsx('es:flex es:flex-col es:gap-2.5 es:px-3 es:py-3.5', contentWrapClassName)}>{children}</div>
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
		className={clsx('es:space-y-0.75', className)}
	/>
);
