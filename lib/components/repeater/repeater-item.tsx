import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode, useContext } from 'react';
import type { Prettify } from '../../utilities/types';

import { copy, dropdownCaret, moreH, trash } from '../../icons/internal';
import { Button } from '../button/button';
import { Disclosure } from '../disclosure/disclosure';
import { rowMenuVisibilityClass } from '../list/reorderable-grid';
import { Menu, MenuItem, MenuSeparator } from '../menu/menu';
import { RepeaterContext } from './repeater-context';

type RepeaterItemProps = Omit<ComponentPropsWithoutRef<typeof Disclosure>, 'icon' | 'label' | 'subtitle' | 'className' | 'actions'> & {
	/** Icon to display in the label. */
	icon?: ReactNode;
	/** Label to display. */
	label?: ReactNode;
	/** Subtitle to display. */
	subtitle?: ReactNode;
	/** Actions to display to the right of the label. */
	actions?: ReactNode;
	/** Classes to pass to the item. */
	className?: string;
	/** The text value of the item. */
	textValue?: string;
	/** Additional menu options to display next to the expand button. */
	menuOptions?: ReactNode;
	/** If `true`, the menu button next to the expand button is not displayed. */
	noMenuButton?: boolean;
	/** If `true`, the item cannot be expanded. */
	expandDisabled?: boolean;
};

/**
 * A Repeater item.
 *
 * @component
 * @param {RepeaterItemProps} props - Component props.
 *
 * @returns {JSX.Element} The RepeaterItem component.
 *
 * @see {@link Repeater} for usage example.
 */
export const RepeaterItem = (props: Prettify<RepeaterItemProps>) => {
	const { children, icon, label, subtitle, className, headerClassName, contentWrapClassName, actions, expandDisabled, menuOptions, noMenuButton, ...rest } = props;
	const context = useContext(RepeaterContext);

	if (!context) {
		throw new Error('RepeaterItem must be used within RepeaterContext.Provider');
	}

	const { controls, deleteItem, duplicateItem, isDragged, canDelete, canAdd, allOpen, setOpenItems, isItemOpen, id, noDuplicateButton } = context;

	return (
		<Disclosure
			icon={!controls.selectionCheckbox && icon}
			leadingControl={controls.selectionCheckbox}
			label={label}
			subtitle={subtitle}
			labelClassName={className}
			contentWrapClassName={clsx('es:border-be-0!', contentWrapClassName)}
			headerClassName={clsx(
				'es:transition-plus es:[&>label]:pointer-events-none',
				!isItemOpen && !isDragged && 'es:not-group-first:not-group-before-current:rounded-t-6 es:not-group-last:not-group-after-current:rounded-b-6',
				isDragged && 'es:rounded-16! es:bg-gray-100! es:inset-ring-gray-200',
				headerClassName,
			)}
			open={isItemOpen}
			disabled={expandDisabled}
			onOpenChange={(open) => {
				setOpenItems((previousOpenItems) => ({ ...previousOpenItems, [id]: open }));
			}}
			key={String(allOpen)}
			customOpenButton={({ open, toggleOpen, tooltip, disabled }) => (
				<div className='es:flex es:items-center es:gap-4'>
					{controls.dragHandle}
					<div className={clsx(rowMenuVisibilityClass, 'es:empty:hidden')}>
						{noMenuButton && controls.moveMenu}
						<Menu
							hidden={noMenuButton}
							triggerIcon={moreH}
							triggerProps={{
								className: 'es:icon:size-20 es:icon:shrink-0',
								type: 'ghost',
								'aria-label': __('More options', 'eightshift-ui-components'),
							}}
							tooltip={__('More options', 'eightshift-ui-components')}
						>
							{menuOptions}

							{menuOptions ? <MenuSeparator /> : null}
							{controls.moveActions}
							{controls.moveActions && <MenuSeparator />}

							{!noDuplicateButton ? (
								<MenuItem
									disabled={!canAdd}
									icon={copy}
									onPress={() => duplicateItem()}
								>
									{__('Duplicate', 'eightshift-ui-components')}
								</MenuItem>
							) : null}

							<MenuItem
								disabled={!canDelete}
								icon={trash}
								onPress={() => deleteItem()}
								danger
							>
								{__('Remove', 'eightshift-ui-components')}
							</MenuItem>
						</Menu>
					</div>
					<div className='es:grid es:size-32 es:shrink-0 es:place-items-center'>
						<Button
							type='secondary'
							icon={dropdownCaret}
							onPress={toggleOpen}
							tooltip={tooltip}
							aria-label={tooltip}
							aria-expanded={open}
							disabled={disabled}
							className={clsx('es:size-26! es:rounded-full! es:icon:size-16! es:icon:stroke-[1.6] es:icon:transition-transform', open && 'es:icon:-scale-y-100')}
						/>
					</div>
				</div>
			)}
			actions={actions}
			noFocusHandling
			standalone
			{...rest}
		>
			{children}
		</Disclosure>
	);
};
