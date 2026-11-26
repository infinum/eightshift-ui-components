# Tabs

Choose a design with `Tabs`’s `type` prop. The design sets both the visual treatment and keyboard navigation direction.

| `type` | Orientation | Selected indicator |
| --- | --- | --- |
| `basic` (default) | Horizontal | Accent underline below the icon and label |
| `segmented` | Horizontal | Raised segment in a tinted strip |
| `pill` | Horizontal | Rounded highlight behind the label |
| `pillVertical` | Vertical | Rounded highlight behind the label |
| `sidebar` | Vertical | Subtle row highlight; supports a subtitle |
| `iconSidebar` | Vertical | Accent backplate behind the icon, above the label |

All six variants animate the selected indicator and respect reduced motion. Tabs can have text and an optional icon. Supply an icon for `iconSidebar` to get the backplate treatment shown in the demo.

```tsx
<Tabs type='sidebar'>
	<TabList aria-label='Settings'>
		<Tab id='general' label='General' subtitle='Site identity' />
		<Tab id='publishing' label='Publishing' subtitle='Editorial defaults' />
	</TabList>
	<TabPanel>General settings</TabPanel>
	<TabPanel>Publishing settings</TabPanel>
</Tabs>
```

## Migration

Remove `vertical` and `flat`. Replace `underline` and `underlineSecondary` with `basic`. For the old `pill`, use `pill` horizontally or `pillVertical` vertically. For `pillCompact`, `bubble`, or `chips`, pick the closest new design: `segmented` for a horizontal strip, `pill` for horizontal pills, or `sidebar` for vertical rows.

The `Tabs` / `TabList` / `Tab` / `TabPanel` composition and selection props are unchanged. Panels still match tabs in order.
