# Tabs

Use `Tabs` for basic underline tabs, or choose a named variant. Only `Tabs.Pill` accepts `orientation`; the other variants have a fixed direction for layout and keyboard navigation.

| Component | Orientation | Selected indicator |
| --- | --- | --- |
| `Tabs` | Horizontal | Accent underline below the icon and label |
| `Tabs.Segmented` | Horizontal | Raised, softly shaded segment in a recessed strip |
| `Tabs.Pill` | Horizontal by default; set `orientation='vertical'` for vertical pills | Rounded highlight behind the label |
| `Tabs.Sidebar` | Vertical | Subtle row highlight; supports a subtitle |
| `Tabs.IconSidebar` | Vertical | Top-aligned tabs with 2px gaps and 20 × 20px icons in compact rounded-rectangle backplates above the labels |

All layouts animate the selected indicator and respect reduced motion. Keyboard focus is drawn inside the tab, above the selection indicator, so it stays visible at the edges of a horizontally scrolling tab strip. Tabs can have text and an optional icon. Basic tabs use 20×20px icons; all named variants use 18×18px icons. Supply an icon for `iconSidebar` to get the backplate treatment shown in the demo.

Basic tab items are capped at 112px wide by default. Longer labels display an ellipsis while retaining their full accessible name. Named variants are not affected.

Panel-switching tabs use the default cursor. Enabled tabs with an `href` use the pointer cursor.

All layouts use `es:overridable:gap-16` between the strip and the active panel. Override it on the Tabs root with a plain gap utility such as `className='es:gap-0'`; no `!important` is needed.

- `Tabs` and `Tabs.Pill` accept `align='start' | 'center' | 'end'`. For horizontal tabs, alignment positions the tabs within the strip; `start` is left in left-to-right layouts. For vertical pills, it positions the whole strip at the top (`start`), middle (`center`), or bottom (`end`) beside the panel. The default is `start`.
- `Tabs.Segmented` fills the available width by default. Set `fullWidth={false}` to fit the strip to its tabs; it still scrolls if the tabs need more room.

```tsx
<Tabs.Sidebar>
	<TabList aria-label='Settings'>
		<Tab id='general' label='General' subtitle='Site identity' />
		<Tab id='publishing' label='Publishing' subtitle='Editorial defaults' />
	</TabList>
	<TabPanel>General settings</TabPanel>
	<TabPanel>Publishing settings</TabPanel>
</Tabs.Sidebar>
```

## Migration

Remove `type`, `vertical`, and `flat`. Replace `basic`, `underline`, and `underlineSecondary` with `<Tabs>`. Use `<Tabs.Segmented>`, `<Tabs.Sidebar>`, or `<Tabs.IconSidebar>` for the corresponding designs. Replace `pill` with `<Tabs.Pill>` and `pillVertical` (or `pill` with `vertical`) with `<Tabs.Pill orientation='vertical'>`. For `pillCompact`, `bubble`, or `chips`, choose the closest named variant.

The `Tabs` / `TabList` / `Tab` / `TabPanel` composition and selection props are unchanged. Panels still match tabs in order.

A `Panel` rendered directly inside a `TabPanel` omits its top padding. Nested panels keep their normal padding.

Horizontal tab lists show subtle edge fades when more tabs can be scrolled into view. Pass `showOverflowIndicator={false}` to `TabList` to opt out. Browsers without CSS scroll-driven animations keep normal scrolling without the fades.
