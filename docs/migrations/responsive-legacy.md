# Migrate from ResponsiveLegacy

`ResponsiveLegacy` is deprecated. Use `Responsive` for new code. This is not a drop-in rename: `Responsive` reads and writes a single object keyed by breakpoint, rather than updating one named attribute at a time.

## Copyable migration prompt

> Find usages of `ResponsiveLegacy` from `@eightshift/ui-components` and replace them with `Responsive`. Before changing the JSX, inspect the old `attribute` mapping, saved values, breakpoint order, and the code that consumes those values (including the frontend styles). Preserve the effective value at each viewport width.
>
> Pass an explicit `breakpoints` array and keep the existing width map as `breakpointData`. `Responsive` expects the smallest breakpoint first in that array. Read the old base value from the first breakpoint in the **legacy** order (largest first when the order was derived from `breakpointData`), using `attribute[breakpoint] ?? breakpoint`, and store it under `_default`. For a legacy desktop-first setup, set `_desktopFirst: true` and map overrides to the matching `max-*` keys. Check the exact width boundaries before choosing `desktopFirstBreakpoints` or the `useLegacyDesktopFirst` compatibility setting; do not assume the same breakpoint names imply the same ranges.
>
> Remove `attribute`, `inheritValue`, and `allowUndefined` from the JSX. In the data conversion, omit inherited overrides using the old sentinel (`undefined` when `allowUndefined` was set, otherwise `inheritValue` or the default `''`). Do not filter by truthiness: `false` and `0` may be real values. Replace `onChange(attributeName, newValue)` with `onChange(nextValue)` for the whole breakpoint object. Keep existing persisted attributes working through a read/write adapter if the storage schema must stay unchanged; otherwise migrate both saved values and their readers together.
>
> Keep the existing inner control where possible and wire it to `currentValue` and `handleChange` from the render callback. Verify existing saved configurations, editing and clearing an override, and the rendered result just below and above each breakpoint.
