# Disclosure

Use `Disclosure` to show or hide a panel. The `Expandable` export was removed in v9. Import `Disclosure` and update the JSX tags. Use `open` to set a standalone panel's initial state and `onOpenChange` to listen for toggles.

The header and panel have no surrounding surface or default horizontal padding. The panel has no top padding; the header provides the spacing above the content. When expanded, a subtle 1px accent line with rounded ends sits 6px clear of the leading edge, with 8px of space at the top and bottom. The expand button uses the secondary button style and the same chevron as Select, flipping it when expanded. The `flat` prop is deprecated and no longer changes the appearance.

## Grouping panels

Give each `Disclosure` a unique `id` within its `DisclosureGroup`. Multiple panels can be open by default. Set `allowsMultipleExpanded={false}` to open at most one panel at a time.

```tsx
import { Disclosure, DisclosureGroup } from '@eightshift/ui-components';

<DisclosureGroup defaultExpandedKeys={['details']}>
	<Disclosure id='details' label='Details'>Details content</Disclosure>
	<Disclosure id='settings' label='Settings'>Settings content</Disclosure>
</DisclosureGroup>;
```

The group owns which panels are open, so use `defaultExpandedKeys` instead of `open` on grouped panels. For controlled state, pass `expandedKeys` and `onExpandedChange` to the group. Use the group's callback to observe changes to the full set, including panels closed when another opens.
