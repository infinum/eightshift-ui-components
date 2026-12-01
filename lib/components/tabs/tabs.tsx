import { __, sprintf } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { Children, cloneElement, createContext, isValidElement, useContext, useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { SelectionIndicator, Tab as ReactAriaTab, TabList as ReactAriaTabList, TabPanel as ReactAriaTabPanel, Tabs as ReactAriaTabs } from 'react-aria-components';

import { Notice } from '../notice/notice';
import type { Prettify } from '../../utilities/types';

type TabsDesign = 'basic' | 'segmented' | 'pill' | 'sidebar' | 'iconSidebar';
type Orientation = NonNullable<ComponentPropsWithoutRef<typeof ReactAriaTabs>['orientation']>;

type TabsProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaTabs>, 'orientation' | 'children' | 'className'> & {
	children?: ReactNode;
	/** Classes to pass to the tabs container. */
	className?: string;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
};

type TabAlignment = 'start' | 'center' | 'end';

type AlignedTabsProps = TabsProps & {
	/** Aligns horizontal tabs within the strip, or a vertical pill strip beside its panel. Defaults to `start`. */
	align?: TabAlignment;
};

type SegmentedTabsProps = TabsProps & {
	/** Stretch the strip and segments across the available width. Defaults to `true`. */
	fullWidth?: boolean;
};

type PillTabsProps = AlignedTabsProps & {
	/** Direction of the pill strip and arrow-key navigation. Defaults to `horizontal`. */
	orientation?: Orientation;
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
	basic: 'es:border-b es:border-gray-300',
	segmented:
		'es:gap-4 es:rounded-16 es:bg-gray-200 es:p-4 es:inset-shadow-[0_0_0_1px_light-dark(#0001,#fff1),0_-1px_light-dark(#fff8,#fff2),0_1px_4px_light-dark(#0002,#0005)] es:forced-colors:inset-shadow-none',
	pill: 'es:gap-4',
	sidebar: 'es:flex-col es:gap-4',
	iconSidebar: 'es:flex-col es:items-stretch es:gap-12',
};

const tabStyles = {
	basic: 'es:overridable:max-w-112 es:flex-col es:gap-6 es:px-12 es:pt-8 es:pb-12 es:selected:text-color-1200',
	segmented: 'es:gap-6 es:rounded-12 es:px-16 es:py-8',
	pill: 'es:gap-6 es:rounded-full es:px-16 es:py-8',
	sidebar: 'es:justify-start es:gap-10 es:rounded-12 es:px-12 es:py-10 es:text-start',
	iconSidebar: 'es:flex-col es:gap-6 es:rounded-12 es:px-8 es:py-8 es:selected:text-color-1200',
};

const indicatorStyles = {
	basic: 'es:inset-x-0 es:bottom-0 es:h-3 es:bg-color-1000',
	segmented:
		'es:inset-0 es:rounded-12 es:bg-canvas es:shadow-sm es:inset-shadow-[0_-1px_light-dark(#0001,#0003),0_0_0_1px_light-dark(#0001,#fff1),0_2px_light-dark(#fffc,#fff3),0_-2px_3px_light-dark(#0001,#0003)] es:forced-colors:shadow-none es:forced-colors:inset-shadow-none',
	pill: 'es:inset-0 es:rounded-full es:bg-gray-300',
	sidebar: 'es:inset-0 es:rounded-12 es:bg-gray-200',
	iconSidebar: 'es:inset-0 es:rounded-full es:bg-color-200',
};

// Keep foreground layers above the indicator even while it crosses neighboring tabs.
const tabForeground = 'es:relative es:z-10 es:group-disabled:opacity-45';

const stripAlignment = {
	horizontal: { start: 'es:justify-start', center: 'es:justify-center-safe', end: 'es:justify-end-safe' },
	vertical: { start: 'es:self-start', center: 'es:self-center', end: 'es:self-end' },
};

const TabDesign = createContext<{ design: TabsDesign; align: TabAlignment; fullWidth: boolean }>({ design: 'basic', align: 'start', fullWidth: true });

const TabIndicator = ({ design }: { design: TabsDesign }) => (
	<SelectionIndicator
		className={clsx(
			'es:pointer-events-none es:absolute es:z-0 es:group-disabled:opacity-45 es:motion-safe:transition-[translate,width,height] es:motion-safe:duration-250 es:motion-safe:ease-out es:forced-colors:bg-[Highlight] es:forced-colors:forced-color-adjust-none',
			indicatorStyles[design],
		)}
	/>
);

const TabsRoot = ({
	children,
	className,
	hidden,
	design,
	orientation = 'horizontal',
	align = 'start',
	fullWidth = true,
	...rest
}: PillTabsProps & SegmentedTabsProps & { design: TabsDesign }) => {
	const baseId = useId();
	const vertical = orientation === 'vertical';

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
		<TabDesign.Provider value={{ design, align, fullWidth }}>
			<ReactAriaTabs
				{...rest}
				orientation={orientation}
				className={clsx(
					'es:min-w-0 es:overridable:gap-16',
					vertical ? 'es:grid es:items-start' : 'es:flex es:flex-col',
					design === 'iconSidebar' && 'es:grid-cols-[minmax(0,5.5rem)_minmax(0,1fr)]',
					vertical && design !== 'iconSidebar' && 'es:grid-cols-[minmax(0,clamp(6rem,27%,13rem))_minmax(0,1fr)]',
					className,
				)}
			>
				{childrenWithIds}
			</ReactAriaTabs>
		</TabDesign.Provider>
	);
};

const BasicTabs = (props: Prettify<AlignedTabsProps>) => (
	<TabsRoot
		{...props}
		design='basic'
		orientation='horizontal'
	/>
);

BasicTabs.displayName = 'Tabs';

/** Basic underline tabs. Use a named variant for other designs. */
export const Tabs = Object.assign(BasicTabs, {
	/** Horizontal tabs on a tinted strip with a raised selection indicator. */
	Segmented: (props: Prettify<SegmentedTabsProps>) => (
		<TabsRoot
			{...props}
			design='segmented'
			orientation='horizontal'
		/>
	),
	/** Rounded selection highlight, horizontal by default. */
	Pill: ({ orientation = 'horizontal', ...props }: Prettify<PillTabsProps>) => (
		<TabsRoot
			{...props}
			design='pill'
			orientation={orientation}
		/>
	),
	/** Vertical navigation with an optional subtitle on each tab. */
	Sidebar: (props: Prettify<TabsProps>) => (
		<TabsRoot
			{...props}
			design='sidebar'
			orientation='vertical'
		/>
	),
	/** Compact vertical navigation with a highlight behind the active icon. */
	IconSidebar: (props: Prettify<TabsProps>) => (
		<TabsRoot
			{...props}
			design='iconSidebar'
			orientation='vertical'
		/>
	),
});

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

	const { design, align, fullWidth } = useContext(TabDesign);

	return (
		<ReactAriaTabList
			aria-label={ariaLabel ?? __('tabs', 'eightshift-ui-components')}
			className={({ orientation }) =>
				clsx(
					'es:isolate es:flex es:min-w-0',
					listStyles[design],
					orientation === 'horizontal' && 'es:overflow-x-auto',
					(design === 'basic' || design === 'pill') && stripAlignment[orientation][align],
					design === 'pill' && (orientation === 'vertical' ? 'es:flex-col es:items-start' : 'es:py-4'),
					design === 'segmented' && !fullWidth && 'es:w-fit es:max-w-full es:self-start',
					className,
				)
			}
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
	const { children, disabled, className, badgeClassName, icon, label, subtitle, badge, invisible, onFocus, ...other } = props;
	const { design, fullWidth } = useContext(TabDesign);
	const iconSidebar = design === 'iconSidebar';
	const cursorClass = other.href ? 'es:cursor-pointer es:disabled:cursor-default' : 'es:cursor-default';

	return (
		<ReactAriaTab
			{...other}
			isDisabled={disabled || invisible}
			onFocus={(event) => {
				const tab = event.currentTarget;
				const list = tab.parentElement;

				// React Aria may leave a partially visible tab clipped. Scroll only the strip.
				if (list?.dataset.orientation === 'horizontal' && list.scrollWidth > list.clientWidth) {
					const tabBounds = tab.getBoundingClientRect();
					const left = list.getBoundingClientRect().left + list.clientLeft;
					const right = left + list.clientWidth;

					if (tabBounds.left < left) {
						list.scrollBy({ left: tabBounds.left - left, behavior: 'instant' });
					} else if (tabBounds.right > right) {
						list.scrollBy({ left: tabBounds.right - right, behavior: 'instant' });
					}
				}

				onFocus?.(event);
			}}
			className={clsx(
				'es:group es:relative es:flex es:min-h-36 es:shrink-0 es:items-center es:justify-center es:text-sm es:font-medium es:text-gray-1100 es:outline-none es:hover:text-gray-1600',
				cursorClass,
				'es:focus-visible:after:pointer-events-none es:focus-visible:after:absolute es:focus-visible:after:inset-0 es:focus-visible:after:z-20 es:focus-visible:after:rounded-[inherit] es:focus-visible:after:outline-2 es:focus-visible:after:-outline-offset-2 es:focus-visible:after:outline-color-1000 es:forced-colors:focus-visible:after:outline-[CanvasText]',
				tabStyles[design],
				design === 'segmented' && fullWidth && 'es:grow',
				design === 'basic' && 'es:focus-visible:after:bottom-3',
				design === 'basic' || iconSidebar ? 'es:forced-colors:selected:text-[Highlight]' : 'es:forced-colors:selected:text-[HighlightText]',
				invisible && 'es:hidden',
				className,
			)}
		>
			{!iconSidebar && <TabIndicator design={design} />}
			{iconSidebar && (
				<span className='es:relative es:grid es:h-44 es:w-64 es:place-items-center'>
					<TabIndicator design={design} />
					<span className={clsx(tabForeground, 'es:forced-colors:group-selected:text-[HighlightText] es:icon:size-18')}>{icon}</span>
				</span>
			)}
			{!iconSidebar && icon && <span className={clsx(tabForeground, 'es:shrink-0', design === 'basic' ? 'es:icon:size-20' : 'es:icon:size-18')}>{icon}</span>}
			<span
				className={clsx(tabForeground, 'es:min-w-0', design === 'basic' && 'es:max-w-full es:truncate', design !== 'sidebar' && design !== 'iconSidebar' && 'es:whitespace-nowrap')}
			>
				{label ?? children}
				{design === 'sidebar' && subtitle && <span className='es:block es:text-xs es:font-normal es:text-gray-1000'>{subtitle}</span>}
			</span>
			{badge != null && <span className={clsx(tabForeground, 'es:rounded-full es:bg-gray-200 es:px-6 es:text-xs', badgeClassName)}>{badge}</span>}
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
			className={clsx('es:min-w-0 es:space-y-12 es:text-13 es:focus-visible:outline-color-1000', className)}
		>
			{children}
		</ReactAriaTabPanel>
	);
};

TabPanel.displayName = 'TabPanel';
