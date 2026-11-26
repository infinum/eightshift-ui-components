# Migrate from ContainerPanel

`ContainerPanel` was removed in v9. `Panel` is a layout-only `div`; it does not add a header, a toggle, or collapsible content.

## Copyable migration prompt

> Find all usages of `ContainerPanel` from `@eightshift/ui-components`, including aliased imports, namespace imports, and local re-exports. Inspect the props at each usage, resolving spreads where possible. Then apply these rules:
>
> - **Layout only:** If the usage passes none of `closable`, `startOpen`, `use`, or `onUseChange`, replace it with `Panel`. Keep its children, `className`, and valid div props. If it uses legacy presentation props, preserve their visible effect explicitly: for example, render the old title, subtitle, icon, and actions as children, express borders with classes, and use conditional rendering for the old `hidden` behavior so hidden children do not mount. Do not pass legacy props through to the DOM or let the old visible `title` become a native tooltip.
> - **Any use-related props (`use` or `onUseChange`), even with `closable`:** Leave the usage unchanged and report it for manual migration. Recommend a `Toggle` in the appropriate controls area and conditional rendering of the former children elsewhere, such as an existing settings tab. Reuse the same enabled value and existing change handler, and preserve saved option values when disabled. If enablement is already controlled elsewhere and there is no change handler, reuse that control instead of adding another toggle. If independent collapse is still needed, suggest a `Disclosure` around the options.
> - **Collapse-related props only (`closable` or `startOpen`):** Leave the usage unchanged and report it for manual migration. Recommend `Disclosure` for collapsible content, mapping the visible title to `label` and `startOpen` to the initial `open` prop. Keep `Panel` inside only if its spacing is needed. If collapse is explicitly disabled, tell the user that `Panel` may suffice after review.
> - **Unresolved spreads or wrappers:** Leave the usage unchanged and report what could not be determined. Do not assume that the legacy behavior is absent.
>
> Update imports for the usages you replace. Don't remove a legacy import while it still has references. Report the files changed, then list every remaining usage with `file:line`, the relevant props, and a recommended replacement. Run the project's usual type check and distinguish failures from remaining legacy imports from any new migration errors. Don't claim the v9 migration is complete while manual usages remain.

For a separate enable switch and settings area, see the [ComponentToggle migration prompt](./component-toggle.md).
