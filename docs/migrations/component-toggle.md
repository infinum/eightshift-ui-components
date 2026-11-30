# Migrate from ComponentToggle

`ComponentToggle` was removed in v9. Use a `Toggle` to enable or disable the feature, and conditionally render its settings elsewhere, such as an existing settings tab. Both locations should read the same enabled value.

`Toggle` reserves 32px of vertical space for the switch without enlarging the track. A longer label or subtitle can make the row taller.

## Copyable migration prompt

> Find usages of `ComponentToggle` from `@eightshift/ui-components` and migrate them to v9. Replace the enable/disable control with `Toggle`: map `useComponent` to `checked`, keep the existing `onChange` handler, and give the toggle a visible, descriptive `label`. Reuse the existing state or persisted attribute; don't introduce a second enabled flag.
>
> Move the former children into a separate settings area, preferably an existing tab panel when the UI already uses tabs. Render those options only when the feature is enabled. Keep their current values, handlers, and defaults so turning the feature off and back on does not reset its configuration. If a usage had `noUseToggle`, keep its existing enablement source instead of adding another toggle. Drop props that only controlled the old expand button or layout; don't recreate `ComponentToggle` as a wrapper.
>
> Remove the old imports and verify that toggling shows and hides the options, previously saved settings survive re-enabling, and unrelated settings and tabs still work.
