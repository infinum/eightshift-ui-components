import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode, useContext } from 'react';
import type { Prettify } from '../../utilities/types';

import { copy, dropdownCaretAlt, moreH, trash } from '../../icons/internal';
import { Button } from '../button/button';
import { Disclosure } from '../disclosure/disclosure';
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
	const { children, icon, label, subtitle, className, actions, expandDisabled, menuOptions, noMenuButton, ...rest } = props;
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
			headerClassName={clsx(
				'es:transition-plus es:[&>label]:pointer-events-none',
				!isItemOpen && !isDragged && 'es:not-group-first:not-group-before-current:rounded-t-md es:not-group-last:not-group-after-current:rounded-b-md',
				isDragged && 'es:rounded-2xl! es:bg-surface-50! es:inset-ring-surface-100',
			)}
			open={isItemOpen}
			disabled={expandDisabled}
			onOpenChange={(open) => {
				setOpenItems((previousOpenItems) => ({ ...previousOpenItems, [id]: open }));
			}}
			key={String(allOpen)}
			customOpenButton={({ open, toggleOpen, tooltip, disabled }) => (
				<div className='es:flex es:items-center es:gap-px'>
					{controls.dragHandle}
					{noMenuButton && controls.moveMenu}
					<Menu
						hidden={noMenuButton}
						triggerIcon={moreH}
						triggerProps={{
							className: 'es:icon:size-5 es:icon:shrink-0',
							size: 'small',
							type: 'ghost',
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
					<Button
						type='ghost'
						icon={dropdownCaretAlt}
						onPress={toggleOpen}
						tooltip={tooltip}
						disabled={disabled}
						className={clsx('es:icon:size-5 es:icon:transition-transform', open && 'es:icon:-scale-y-100')}
						size='small'
					/>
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
