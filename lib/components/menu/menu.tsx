import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import {
	Menu as ReactAriaMenu,
	MenuItem as ReactAriaMenuItem,
	MenuSection as ReactAriaMenuSection,
	MenuTrigger,
	Separator as ReactAriaSeparator,
	SubmenuTrigger,
} from 'react-aria-components';
import type { Prettify } from '../../utilities/types';
import { Children, Fragment, cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { chevronRight, dummySpacer, hamburgerMenu, menuItemCheck, menuItemCircle } from '../../icons/internal';
import { Button } from '../button/button';
import { Popover } from '../popover/popover';
import { RichLabel } from '../rich-label/rich-label';

type ReactAriaMenuProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaMenu>, 'children' | 'className'>;
type MenuTriggerProps = Omit<ComponentPropsWithoutRef<typeof MenuTrigger>, 'children' | 'trigger'>;
type MenuPopoverProps = ComponentPropsWithoutRef<typeof Popover>;
type ReactAriaMenuItemProps = ComponentPropsWithoutRef<typeof ReactAriaMenuItem>;

type MenuProps = ReactAriaMenuProps &
	MenuTriggerProps & {
		children?: ReactNode;
		/** The label of the trigger button. */
		triggerLabel?: ReactNode;
		/** The icon of the trigger button. */
		triggerIcon?: ReactNode;
		/** Props to pass to the trigger button. */
		triggerProps?: ComponentPropsWithoutRef<typeof Button>;
		/** Tooltip text to display on the trigger button. */
		tooltip?: ReactNode;
		/** If `true`, the menu will not close when an item is selected. Defaults to `false`. */
		keepOpen?: boolean;
		/** If `true`, the menu will open on long press instead of click. If enabled, a regular `onPress` event can also be passed to the trigger button to enable dual behavior. Defaults to `false`. */
		openOnLongPress?: boolean;
		/** Props to pass to the popover. */
		popoverProps?: MenuPopoverProps;
		/** If `true`, the trigger button is disabled. */
		disabled?: boolean;
		/** If `true`, the popover will not have a fixed width. */
		manualWidth?: boolean;
		/** If `true`, the component is not rendered. */
		hidden?: boolean;
		'aria-label'?: string;
	};

type MenuSectionProps = {
	children?: ReactNode;
	/** The label of the section. */
	label?: ReactNode;
};

type MenuSeparatorProps = ComponentPropsWithoutRef<typeof ReactAriaSeparator>;

type MenuItemProps = Omit<ReactAriaMenuItemProps, 'children' | 'className' | 'isDisabled' | 'aria-label' | 'onClick'> & {
	children?: ReactNode;
	/** The icon of the item. */
	icon?: ReactNode;
	/** A slot for text like the keyboard shortcut, displayed on the right side of the item. */
	shortcut?: ReactNode;
	/** If `true`, the item is marked as checked. This is visually represented by a checkmark icon. */
	checked?: boolean;
	/** If `true`, the item is marked as selected. This is visually represented by a circle. */
	selected?: boolean;
	/** If `true`, the item will be disabled. */
	disabled?: boolean;
	/** The icon at the right side of the item. */
	endIcon?: ReactNode;
	/** The subtitle below the main label. */
	subtitle?: ReactNode;
	/** Function to run when the item is clicked. */
	onClick?: ReactAriaMenuItemProps['onAction'];
	onClickNative?: ReactAriaMenuItemProps['onClick'];
	/** If `true`, the item appearance is tweaked to indicate a dangerous action. */
	danger?: boolean;
	/** If `true`, the item appearance is tweaked to indicate a primary action. */
	primary?: boolean;
	/** Classes to pass to the menu item. */
	className?: string;
	/** Aria label for the menu item. Defaults to the children text or 'Menu item' if children is not a string. */
	'aria-label'?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

type SubMenuItemProps = {
	children?: ReactNode;
	/** The trigger button for the submenu. **This should be a `MenuItem`.** */
	trigger: ReactElement<{ endIcon?: ReactNode }>;
	/** If `true`, the submenu will not close when an item is selected. */
	keepOpen?: boolean;
	/** If `true`, the popover will not have a fixed width. */
	manualWidth?: boolean;
	/** Props to pass to the popover. */
	popoverProps?: MenuPopoverProps;
	'aria-label'?: string;
};

type MenuSectionHeaderProps = Omit<ReactAriaMenuItemProps, 'children' | 'className' | 'isDisabled'> & {
	children?: ReactNode;
	className?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';
const isSymbolValue = <T,>(value: T): value is T & symbol => Object.prototype.toString.call(value) === '[object Symbol]';
const emptyMenuItems: never[] = [];

const isSubMenuItem = (child: ReactNode) => {
	if (!isValidElement<{ children?: ReactNode }>(child)) {
		return false;
	}

	if (child.type === Fragment) {
		return Children.toArray(child.props.children).some(isSubMenuItem);
	}

	if (isStringValue(child.type) || isSymbolValue(child.type)) {
		return false;
	}

	return child.type === SubMenuItem || ('displayName' in child.type && child.type.displayName === 'SubMenuItem');
};

/**
 * A simple menu component.
 *
 * @component
 * @param {MenuProps} props - Component props.
 *
 * @returns {JSX.Element} The Menu component.
 *
 * @example
 * <Menu>
 * 	<MenuSection label='Section 1'>
 * 		<MenuItem>Item 1</MenuItem>
 * 		<MenuItem>Item 2</MenuItem>
 * 	</MenuSection>
 * 	<MenuSection label='Section 2'>
 * 		<MenuItem>Item 3</MenuItem>
 * 		<MenuItem>Item 4</MenuItem>
 * 	</MenuSection>
 * </Menu>
 *
 * @example
 * <Menu>
 * 	<MenuItem>Item 1</MenuItem>
 * 	<MenuItem>Item 2</MenuItem>
 * 	<MenuSeparator />
 * 	<MenuItem>Item 3</MenuItem>
 * 	<MenuItem>Item 4</MenuItem>
 * </Menu>
 *
 * @example
 * <Menu>
 * 	<MenuItem>Item 1</MenuItem>
 * 	<MenuItem>Item 2</MenuItem>
 * 	<SubMenuItem trigger={<MenuItem>Submenu</MenuItem>}>
 * 		<MenuItem>Subitem 1</MenuItem>
 * 		<MenuItem>Subitem 2</MenuItem>
 * 	</SubMenuItem>
 * </Menu>
 */
export const Menu = (props: Prettify<MenuProps>) => {
	const {
		children,
		triggerLabel,
		triggerIcon = !triggerLabel ? hamburgerMenu : undefined,
		triggerProps,
		popoverProps,
		tooltip,
		keepOpen = false,
		'aria-label': ariaLabel = isStringValue(triggerLabel) ? triggerLabel : __('Menu', 'eightshift-ui-components'),
		openOnLongPress = false,
		disabled,
		manualWidth,
		hidden,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	const triggerBehavior = openOnLongPress ? { trigger: 'longPress' as const } : undefined;
	const keepOpenProps = keepOpen
		? {
				selectionMode: 'multiple' as const,
				selectedKeys: new Set<never>(),
				onSelectionChange: () => {},
				items: emptyMenuItems,
			}
		: undefined;

	const hasSubmenuItems = Children.toArray(children).some(isSubMenuItem);
	const resolvedPopoverProps: Partial<MenuPopoverProps> = popoverProps ?? {};
	const { className: popoverClassName, wrapperClassName: popoverWrapperClassName, popoverProps: nestedPopoverProps, ...otherPopoverProps } = resolvedPopoverProps;

	return (
		<MenuTrigger
			{...other}
			{...triggerBehavior}
		>
			<Button
				icon={triggerIcon}
				tooltip={tooltip}
				disabled={disabled}
				{...triggerProps}
			>
				{triggerLabel}
			</Button>
			<Popover
				aria-label={ariaLabel}
				popoverProps={{
					maxHeight: Math.max(240, window.innerHeight * 0.42),
					...nestedPopoverProps,
				}}
				{...otherPopoverProps}
				className={clsx('es:p-4 es:any-focus:outline-hidden', !manualWidth && 'es:w-224', manualWidth && 'es:max-w-320', popoverClassName)}
				wrapperClassName={clsx(!hasSubmenuItems && 'es:overflow-y-auto', popoverWrapperClassName)}
			>
				<ReactAriaMenu
					className='es:flex es:flex-col es:gap-px es:outline-hidden'
					{...other}
					{...keepOpenProps}
				>
					{children}
				</ReactAriaMenu>
			</Popover>
		</MenuTrigger>
	);
};

/**
 * A wrapper for `MenuItem` components that visually groups them and ensures proper keyboard navigation.
 *
 * **Important**: <MenuSection> cannot be mixed with other <MenuItem> in the top-level of the same menu.
 *
 * @component
 * @param {MenuSectionProps} props - Component props.
 *
 * @returns {JSX.Element} The MenuSection component.
 *
 * @see {@link Menu} for usage example.
 */
export const MenuSection = (props: Prettify<MenuSectionProps>) => {
	const { children, label } = props;

	return (
		<>
			<MenuSectionHeader hidden={!label}>{label}</MenuSectionHeader>
			<ReactAriaMenuSection className='es:flex es:flex-col es:gap-px'>{children}</ReactAriaMenuSection>
			<MenuSeparator className='es:last:hidden' />
		</>
	);
};

/**
 * A menu separator.
 *
 * @returns {JSX.Element} The MenuSeparator component.
 *
 * @see {@link Menu} for usage example.
 */
export const MenuSeparator = ({ className }: Prettify<MenuSeparatorProps>) => {
	return <ReactAriaSeparator className={clsx('es:-mx-6 es:my-6 es:h-px es:w-fill es:rounded-full es:bg-gray-900/15', className)} />;
};

/**
 * A menu item.
 *
 * @component
 * @param {MenuItemProps} props - Component props.
 *
 * @returns {JSX.Element} The MenuItem component.
 *
 * @see {@link Menu} for usage example.
 */
export const MenuItem = (props: Prettify<MenuItemProps>) => {
	const {
		icon,
		children,
		subtitle,
		checked,
		selected,
		disabled,
		endIcon,
		onClick,
		onClickNative = (event) => event.stopPropagation(),
		shortcut,
		danger,
		primary,
		className,
		'aria-label': ariaLabel = isStringValue(children) ? children : __('Menu item', 'eightshift-ui-components'),
		hidden,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	let itemIcon = icon;

	if (checked === true) {
		itemIcon = menuItemCheck;
	} else if (selected === true) {
		itemIcon = menuItemCircle;
	} else if (selected === false || checked === false) {
		itemIcon = dummySpacer;
	}

	return (
		<ReactAriaMenuItem
			{...other}
			aria-label={ariaLabel}
			isDisabled={disabled}
			className={clsx(
				'es:flex es:min-w-176 es:items-center es:gap-6',
				'es:rounded-[calc(var(--es-radius-12)-4px)] es:text-sm es:transition es:select-none',
				subtitle && 'es:px-8 es:py-4',
				!subtitle && 'es:p-8',
				'es:any-focus:outline-hidden',
				'es:icon:shrink-0',
				!disabled && !danger && !primary && 'es:[--es-uic-menu-item-highlight:var(--es-uic-color-1100)]',
				!disabled && danger && 'es:[--es-uic-menu-item-highlight:var(--es-uic-status-red-700)] es:[--es-uic-menu-item-icon:var(--es-uic-menu-item-highlight)]',
				!disabled && !danger && primary && 'es:[--es-uic-menu-item-highlight:var(--es-uic-status-green-700)] es:[--es-uic-menu-item-icon:var(--es-uic-menu-item-highlight)]',
				!disabled && 'es:inset-ring-0 es:focus-visible:inset-ring es:forced-colors:focus-visible:outline-solid',
				!disabled && 'es:aria-expanded:bg-gray-300 es:aria-expanded:focus-visible:inset-ring-gray-900/35',
				!disabled &&
					'es:not-aria-expanded:hover:bg-(--es-uic-menu-item-highlight) es:not-aria-expanded:hover:text-on-accent es:not-aria-expanded:hover:[--es-uic-menu-item-detail:currentColor]',
				!disabled &&
					'es:not-aria-expanded:focus-visible:bg-(--es-uic-menu-item-highlight) es:not-aria-expanded:focus-visible:text-on-accent es:not-aria-expanded:focus-visible:inset-ring-on-accent/35 es:not-aria-expanded:focus-visible:[--es-uic-menu-item-detail:currentColor]',
				disabled ? 'es:text-gray-500' : 'es:text-gray-1100',
				className,
			)}
			onAction={onClick}
			onClick={onClickNative}
		>
			<RichLabel
				icon={itemIcon}
				label={children}
				subtitle={subtitle}
				labelClassName='es:leading-16'
				subtitleClassName='es:leading-14'
				iconClassName='es:icon:size-16! es:icon:text-(--es-uic-menu-item-detail,var(--es-uic-menu-item-icon,currentColor))'
				noColor
			/>

			{shortcut ? (
				<div className='es:ml-auto es:shrink-0 es:pl-8 es:text-[0.6875rem] es:tracking-tight es:text-(--es-uic-menu-item-detail,var(--es-uic-gray-500)) es:contrast-more:text-current'>
					{shortcut}
				</div>
			) : null}
			{endIcon ? <div className={clsx('es:shrink-0 es:icon:shrink-0', !shortcut && 'es:ml-auto es:pl-8')}>{endIcon}</div> : null}
		</ReactAriaMenuItem>
	);
};

/**
 * A supplementary menu item that triggers a submenu.
 *
 * @component
 * @param {SubMenuItemProps} props - Component props.
 *
 * @returns {JSX.Element} The SubMenuItem component.
 *
 * @see {@link Menu} for usage example.
 */
export const SubMenuItem = (props: Prettify<SubMenuItemProps>) => {
	const { children, trigger, popoverProps, keepOpen, manualWidth, 'aria-label': ariaLabel } = props;

	const keepOpenProps = keepOpen
		? {
				selectionMode: 'multiple' as const,
				selectedKeys: new Set<never>(),
				onSelectionChange: () => {},
				items: emptyMenuItems,
			}
		: undefined;

	return (
		<SubmenuTrigger>
			{cloneElement(trigger, {
				endIcon: (
					<span className='es:text-(--es-uic-menu-item-detail,var(--es-uic-gray-900)) es:contrast-more:text-current es:icon:size-12! es:icon:stroke-2!'>{chevronRight}</span>
				),
			})}
			<Popover
				aria-label={ariaLabel ?? __('Submenu', 'eightshift-ui-components')}
				offset={-1}
				{...popoverProps}
				className={clsx('es:font-sans', 'es:p-4 es:any-focus:outline-hidden', !manualWidth && 'es:w-224', manualWidth && 'es:max-w-320', popoverProps?.className)}
			>
				<ReactAriaMenu
					aria-label={ariaLabel ?? __('Submenu', 'eightshift-ui-components')}
					className='es:flex es:flex-col es:gap-px es:any-focus:outline-hidden'
					{...keepOpenProps}
				>
					{children}
				</ReactAriaMenu>
			</Popover>
		</SubmenuTrigger>
	);
};

SubMenuItem.displayName = 'SubMenuItem';

/**
 * A decorative menu section header, used to label groups of menu items.
 *
 * @component
 * @param {MenuSectionHeaderProps} props - Component props.
 *
 * @returns {JSX.Element} The MenuSectionHeader component.
 *
 * @example
 * <MenuSectionHeader>Section</MenuSectionHeader>
 */
export const MenuSectionHeader = (props: Prettify<MenuSectionHeaderProps>) => {
	const { children, className, hidden, ...other } = props;

	if (hidden) {
		return null;
	}

	return (
		<ReactAriaMenuItem
			{...other}
			className={clsx(
				'es:mx-4 es:flex es:min-w-176 es:items-center es:gap-6 es:px-4 es:pt-6 es:pb-8 es:font-roundness-100 es:first:pt-8',
				'es:text-12 es:font-semibold es:select-none',
				'es:icon:shrink-0',
				'es:text-gray-900',
				className,
			)}
			isDisabled
		>
			{children}
		</ReactAriaMenuItem>
	);
};

MenuSectionHeader.displayName = 'MenuSectionHeader';
