# Disclosure

Use `Disclosure` to show or hide a panel. The old `Expandable` export is a deprecated alias; change the import and JSX tags to migrate. Use `open` to set a standalone panel's initial state and `onOpenChange` to listen for toggles.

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
