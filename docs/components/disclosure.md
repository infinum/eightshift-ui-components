# Disclosure

Use `Disclosure` to show or hide a panel. The `Expandable` export was removed in v9. Import `Disclosure` and update the JSX tags. Use `open` to set a standalone panel's initial state and `onOpenChange` to listen for toggles.

The header and panel have no surrounding surface or default horizontal padding. The panel has no top padding; the header provides the spacing above the content. The disclosure title uses font weight 500. When expanded, a subtle neutral 1px line sits 12px below the panel content. The circular 26px secondary expand button is centered in a 32px slot. It uses the same chevron as Select, flipping it when expanded. Remove `flat` from existing calls; it no longer has any effect.

## Grouping panels

Give each `Disclosure` a unique `id` within its `DisclosureGroup`. Multiple panels can be open by default. Set `allowsMultipleExpanded={false}` to open at most one panel at a time. An expanded panel gets 8px of extra space after its divider when another item follows.

```tsx
import { Disclosure, DisclosureGroup } from '@eightshift/ui-components';

<DisclosureGroup defaultExpandedKeys={['details']}>
	<Disclosure id='details' label='Details'>Details content</Disclosure>
	<Disclosure id='settings' label='Settings'>Settings content</Disclosure>
</DisclosureGroup>;
```

The group owns which panels are open, so use `defaultExpandedKeys` instead of `open` on grouped panels. For controlled state, pass `expandedKeys` and `onExpandedChange` to the group. Use the group's callback to observe changes to the full set, including panels closed when another opens.
