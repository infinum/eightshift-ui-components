import { __, sprintf } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { Children, cloneElement, createContext, isValidElement, useContext, useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { SelectionIndicator, Tab as ReactAriaTab, TabList as ReactAriaTabList, TabPanel as ReactAriaTabPanel, Tabs as ReactAriaTabs } from 'react-aria-components';

import { Notice } from '../notice/notice';
import type { Prettify } from '../../utilities/types';

type TabsType = 'basic' | 'segmented' | 'pill' | 'pillVertical' | 'sidebar' | 'iconSidebar';

type TabsProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaTabs>, 'orientation' | 'children' | 'className'> & {
	children?: ReactNode;
	/** Classes to pass to the tabs container. */
	className?: string;
	/** Design of the tabs. Defaults to `basic`. */
	type?: TabsType;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

type TabListProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaTabList>, 'children' | 'className'> & {
	children?: ReactNode;
	/** Classes to pass to the tab list. */
	className?: string;
};

type TabProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaTab>, 'className' | 'children' | 'isDisabled'> & {
	children?: ReactNode;
	/** Whether the tab is disabled. */
	disabled?: boolean;
	/** Classes to pass to the tab. */
	className?: string;
	badgeClassName?: string;
	/** Icon to show on the tab. */
	icon?: ReactNode;
	/** Badge to render besides the label. */
	badge?: ReactNode;
	/** If `true`, the tab is disabled and not rendered, but is not unmounted from the DOM. */
	invisible?: boolean;
	/** Tab label. **Note**: overrides inner items! */
	label?: ReactNode;
	/** Optional subtitle for the sidebar variant. */
	subtitle?: ReactNode;
	/** The tab unique identifier. */
	id?: string;
};

type TabPanelProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaTabPanel>, 'className'> & { className?: string };

type NamedElement<Props> = ReactElement<Props> & {
	type: {
		displayName?: string;
	};
};

const isReactElement = <Props,>(child: ReactNode): child is ReactElement<Props> => isValidElement<Props>(child);
const isStringValue = <T,>(value: T): value is T & string => Object.prototype.toString.call(value) === '[object String]';

const isSymbolValue = <T,>(value: T): value is T & symbol => Object.prototype.toString.call(value) === '[object Symbol]';

const isNamedElement = <Props,>(child: ReactNode, name: string): child is NamedElement<Props> => {
	if (!isValidElement(child) || isStringValue(child.type) || isSymbolValue(child.type)) {
		return false;
	}

	// SAFETY: Non-intrinsic React component types may expose a displayName for composition checks.
	return (child.type as { displayName?: string }).displayName === name;
};

const listStyles = {
	basic: 'es:border-b es:border-secondary-200',
	segmented: 'es:gap-1 es:rounded-2xl es:bg-secondary-100 es:p-1',
	pill: 'es:gap-1 es:py-1',
	pillVertical: 'es:flex-col es:items-start es:gap-1',
	sidebar: 'es:flex-col es:gap-1',
	iconSidebar: 'es:flex-col es:items-stretch es:gap-3',
};

const tabStyles = {
	basic: 'es:flex-col es:gap-1.5 es:px-3 es:pt-2 es:pb-3 es:selected:text-accent-800',
	segmented: 'es:grow es:gap-1.5 es:rounded-xl es:px-4 es:py-2',
	pill: 'es:gap-1.5 es:rounded-full es:px-4 es:py-2',
	pillVertical: 'es:gap-1.5 es:rounded-full es:px-4 es:py-2',
	sidebar: 'es:justify-start es:gap-2.5 es:rounded-xl es:px-3 es:py-2.5 es:text-start',
	iconSidebar: 'es:flex-col es:gap-1.5 es:rounded-xl es:px-2 es:py-2 es:selected:text-accent-800',
};

const indicatorStyles = {
	basic: 'es:inset-x-0 es:bottom-0 es:h-0.75 es:bg-accent-600',
	segmented: 'es:inset-0 es:rounded-xl es:bg-white es:shadow-sm',
	pill: 'es:inset-0 es:rounded-full es:bg-secondary-200',
	pillVertical: 'es:inset-0 es:rounded-full es:bg-secondary-200',
	sidebar: 'es:inset-0 es:rounded-xl es:bg-secondary-100',
	iconSidebar: 'es:inset-0 es:rounded-full es:bg-accent-100',
};

const TabDesign = createContext<TabsType>('basic');

const TabIndicator = ({ design }: { design: TabsType }) => (
	<SelectionIndicator
		className={clsx(
			'es:pointer-events-none es:absolute es:z-0 es:motion-safe:transition-[translate,width,height] es:motion-safe:duration-250 es:motion-safe:ease-out es:forced-colors:bg-[Highlight] es:forced-colors:forced-color-adjust-none',
			indicatorStyles[design],
		)}
	/>
);

/**
 * Main tab container.
 *
 * @component
 * @param {TabsProps} props - Component props.
 *
 * @returns {JSX.Element} The Tabs component.
 *
 * @example
 * <Tabs>
 * 	<TabList>
 * 		<Tab>Tab 1</Tab>
 * 		<Tab>Tab 2</Tab>
 * 	</TabList>
 * 	<TabPanel>Content 1</TabPanel>
 * 	<TabPanel>Content 2</TabPanel>
 * </Tabs>
 */
export const Tabs = (props: Prettify<TabsProps>) => {
	const { children, className, hidden, type = 'basic', ...rest } = props;
	const baseId = useId();
	const vertical = type === 'pillVertical' || type === 'sidebar' || type === 'iconSidebar';

	if (hidden) {
		return null;
	}

	const preparedChildren = Children.toArray(children);
	const firstTabList = preparedChildren.find((child) => isNamedElement<TabListProps>(child, 'TabList'));
	const tabItems = Children.toArray(firstTabList?.props.children).filter(isReactElement<TabProps>);
	const tabPanelItems = preparedChildren.filter((child) => isNamedElement<TabPanelProps>(child, 'TabPanel'));
	const realTabIds = tabItems.map((tab, index) => tab.props.id ?? `tab-${baseId}-${index + 1}`);
	const tabCount = tabItems.length;
	const tabPanelCount = tabPanelItems.length;

	const childrenWithIds = preparedChildren.reduce<ReactNode[]>((accumulator, child, index) => {
		if (isNamedElement<TabListProps>(child, 'TabList')) {
			const childItems = Children.toArray(child.props.children).filter(isReactElement<TabProps>);

			if (childItems.length < 1) {
				return accumulator;
			}

			return [
				...accumulator,
				cloneElement(
					child,
					{
						key: index,
					},
					childItems.map((innerChild, innerIndex) =>
						cloneElement(innerChild, {
							id: innerChild.props.id ?? realTabIds[innerIndex] ?? `tab-${baseId}-${innerIndex + 1}`,
							key: innerIndex,
						}),
					),
				),
			];
		}

		if (isNamedElement<TabPanelProps>(child, 'TabPanel')) {
			const tabPanelIndex = tabPanelItems.indexOf(child);
			const panelId = realTabIds[tabPanelIndex] ?? `tab-${baseId}-${tabPanelIndex + 1}`;

			return [
				...accumulator,
				cloneElement(child, {
					id: panelId,
					key: index,
				}),
			];
		}

		return accumulator;
	}, []);

	if (tabCount !== tabPanelCount) {
		return (
			<Notice
				type='error'
				label={__('Component is not configured correctly. Skipping render to prevent errors.', 'eightshift-ui-components')}
				subtitle={sprintf(
					__('Number of <Tab>s (%s) and <TabPanel>s (%s) should be the same. <Tab>s should be within a <TabList>.', 'eightshift-ui-components'),
					String(tabCount),
					String(tabPanelCount),
				)}
				alignIconToTitle
			/>
		);
	}

	return (
		<TabDesign.Provider value={type}>
			<ReactAriaTabs
				{...rest}
				orientation={vertical ? 'vertical' : 'horizontal'}
				className={clsx(
					'es:min-w-0',
					vertical && 'es:grid es:items-start es:gap-4',
					type === 'iconSidebar' && 'es:grid-cols-[minmax(0,5.5rem)_minmax(0,1fr)]',
					(type === 'sidebar' || type === 'pillVertical') && 'es:grid-cols-[minmax(0,clamp(6rem,27%,13rem))_minmax(0,1fr)]',
					className,
				)}
			>
				{childrenWithIds}
			</ReactAriaTabs>
		</TabDesign.Provider>
	);
};

Tabs.displayName = 'Tabs';

/**
 * Container for tabs within the Tabs component.
 *
 * @component
 * @param {TabListProps} props - Component props.
 *
 * @returns {JSX.Element} The TabList component.
 *
 * @see {@link Tabs} for usage example.
 */
export const TabList = (props: Prettify<TabListProps>) => {
	const { children, 'aria-label': ariaLabel, className, ...other } = props;

	const design = useContext(TabDesign);

	return (
		<ReactAriaTabList
			aria-label={ariaLabel ?? __('tabs', 'eightshift-ui-components')}
			className={clsx('es:flex es:min-w-0', listStyles[design], ['basic', 'segmented', 'pill'].includes(design) && 'es:overflow-x-auto', className)}
			{...other}
		>
			{children}
		</ReactAriaTabList>
	);
};

TabList.displayName = 'TabList';

/**
 * A tab within the TabList component, in the Tabs component.
 *
 * @component
 * @param {TabProps} props - Component props.
 *
 * @returns {JSX.Element} The Tab component.
 *
 * @see {@link Tabs} for usage example.
 */
export const Tab = (props: Prettify<TabProps>) => {
	const { children, disabled, className, badgeClassName, icon, label, subtitle, badge, invisible, ...other } = props;
	const design = useContext(TabDesign);
	const iconSidebar = design === 'iconSidebar';

	return (
		<ReactAriaTab
			{...other}
			isDisabled={disabled || invisible}
			className={clsx(
				'es:group es:relative es:isolate es:flex es:min-h-9 es:shrink-0 es:cursor-pointer es:items-center es:justify-center es:text-sm es:font-medium es:text-secondary-700 es:outline-hidden es:hover:text-secondary-950 es:focus-visible:inset-ring-2 es:focus-visible:inset-ring-accent-600 es:disabled:cursor-default es:disabled:opacity-45',
				tabStyles[design],
				design === 'basic' || iconSidebar ? 'es:forced-colors:selected:text-[Highlight]' : 'es:forced-colors:selected:text-[HighlightText]',
				invisible && 'es:hidden',
				className,
			)}
		>
			{!iconSidebar && <TabIndicator design={design} />}
			{iconSidebar && (
				<span className='es:relative es:grid es:h-11 es:w-16 es:place-items-center'>
					<TabIndicator design={design} />
					<span className='es:relative es:z-10 es:forced-colors:group-selected:text-[HighlightText] es:icon:size-6'>{icon}</span>
				</span>
			)}
			{!iconSidebar && icon && (
				<span className={clsx('es:relative es:z-10 es:shrink-0', design === 'basic' || design === 'sidebar' ? 'es:icon:size-5' : 'es:icon:size-4')}>{icon}</span>
			)}
			<span className={clsx('es:relative es:z-10 es:min-w-0', design !== 'sidebar' && design !== 'iconSidebar' && 'es:whitespace-nowrap')}>
				{label ?? children}
				{design === 'sidebar' && subtitle && <span className='es:block es:text-xs es:font-normal es:text-secondary-600'>{subtitle}</span>}
			</span>
			{badge != null && <span className={clsx('es:relative es:z-10 es:rounded-full es:bg-secondary-100 es:px-1.5 es:text-xs', badgeClassName)}>{badge}</span>}
		</ReactAriaTab>
	);
};

Tab.displayName = 'Tab';

/**
 * Container for tab content within the Tabs component.
 *
 * @component
 * @param {TabPanelProps} props - Component props.
 *
 * @returns {JSX.Element} The TabPanel component.
 *
 * @see {@link Tabs} for usage example.
 */
export const TabPanel = (props: Prettify<TabPanelProps>) => {
	const { children, className, ...other } = props;

	return (
		<ReactAriaTabPanel
			{...other}
			className={clsx('es:min-w-0 es:space-y-3 es:text-13 es:focus-visible:outline-accent-600', className)}
		>
			{children}
		</ReactAriaTabPanel>
	);
};

TabPanel.displayName = 'TabPanel';
