# Migrate legacy Button types

The old `Button` types were removed in v9. See the [Button guide](../components/button.md) for the supported variants and glass tones.

## Copyable migration prompt

> Find usages of `Button` from `@eightshift/ui-components`, including aliased or namespace imports, re-exports, wrappers, and objects passed through `Menu.triggerProps` and `OptionPicker.Menu.wrapperProps.triggerProps`. Resolve literal types, conditions, and spreads where possible. Do not rewrite native buttons, `ToggleButton`, or `ButtonGroup`.
>
> - Omitted `type` or `default` → omit `type` or use `secondary`. `simple` → `ghost`. Keep `ghost` and `outline` unchanged. For a ghost menu trigger, pass `triggerProps={{ type: 'ghost' }}` to `Menu`, or `wrapperProps={{ triggerProps: { type: 'ghost' } }}` to `OptionPicker.Menu`. Use `type`, not `variant`.
> - `selected` → `primary`. For `selectedSimple`, `selectedGhost`, and `selectedOutline`, use `primary` for stronger active emphasis, or retain `ghost`/`outline` with explicit active styling if the visual hierarchy calls for it. Preserve existing state and `aria-pressed`; do not add pressed semantics to one-shot actions.
> - `danger`, `dangerSimple`, `dangerGhost`, `dangerOutline` → `primary`, `ghost`, `ghost`, `outline`, respectively. Merge `es-uic-theme-red` into the existing `className`, resolving conflicting tint classes without dropping unrelated classes.
> - `glass` and `glassDark` → `Button.Glass` with `tone='light'` and `tone='dark'`, respectively. `selectedGlass` → `Button.Glass` with `tone='accent'`. `dangerGlass` → `Button.Glass` with `tone='accent'` and `es-uic-theme-red`. Remove the old `type` and any `flat` prop from glass buttons; keep supported props, labels, children, refs, and handlers. For a props-only trigger, use the component’s custom trigger slot if available rather than passing a glass tone to a standard button.
> - Report unresolved values, conflicting theme choices, and wrappers with no custom trigger slot for manual migration. List each with its file and line, then run the project's typecheck and report remaining legacy usages separately from new errors.
