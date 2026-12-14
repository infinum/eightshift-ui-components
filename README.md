# Eightshift UI components

WordPress compatibility rules for focus, links, fields and popovers apply only under `body.wp-admin`.

Load one UI Components stylesheet per document. Mixing `styles` with `styles-editor` can cause scoped base colors to override hover states.

A collection of commonly-used UI components, utilities and icons, meant to provide the best experience both for users and developers while making the editor UI look modern.

Built using [React Aria components](https://react-spectrum.adobe.com/react-aria/), styled using [TailwindCSS](https://tailwindcss.com/). Build process and library export is set up with [Vite](https://vitejs.dev/).

## Local setup

> [!IMPORTANT]
> Uses [Bun](https://bun.com/) for package management.

1. Clone the repository
2. `bun install`
3. `bun start` to run the example

The preview loads its component styles through [`src/preview.css`](./src/preview.css). Use that entry point rather than importing [`lib/index.css`](./lib/index.css) directly: the shared stylesheet needs the Tailwind `es:` prefix configured by the library style entry point.

## Component documentation

- [ControlGroup](./docs/components/control-group.md) — surfaced groups and full-width settings sections.
- [Disclosure](./docs/components/disclosure.md) — standalone panels, grouping, and migration from `Expandable`.
- [Draggable](./docs/components/draggable.md) — sortable custom layouts and wrapper-free items.
- [FilePickerShell](./docs/components/file-picker-shell.md) — file and image previews.
- [Input](./docs/components/input.md) — text, search, multiline, numeric, and link inputs.
- [List](./docs/components/list.md) — editable and reorderable lists.
- [OptionPicker](./docs/components/option-picker.md) — variants, usage, and migration from `OptionSelect`.
- [Button](./docs/components/button.md) — variants, tints, and glass overlays.
- [Popover](./docs/components/popover.md) — built-in triggers and custom anchoring.
- [Tabs](./docs/components/tabs.md) — six designs with fixed orientations.

## Migration prompts

- [v8.x → v9](./docs/migrations/v8-to-v9.md) — a copyable prompt for migrating a consumer project, including component APIs, styles, and verification.
- [Button](./docs/migrations/button.md) — replace legacy types with variants, tints, or `Button.Glass`.
- [ComponentToggle](./docs/migrations/component-toggle.md) — use a `Toggle` and conditionally render the settings.
- [ContainerPanel](./docs/migrations/container-panel.md) — migrate layout-only usages and review toggled or collapsible panels.
- [ResponsiveLegacy](./docs/migrations/responsive-legacy.md) — migrate saved breakpoint values to `Responsive`.

## Linting and formatting

Formatting requires Bun 1.4.4 or newer. Settings live in `bunfig.toml`; no standalone formatter is needed. `quoteProps = "preserve"` keeps intentional property-key quotes, preserving compatibility with identifier-based lint rules.

Run `bun run lint` to check TypeScript, React, and Tailwind classes. Tailwind checks use `lib/style.css`, including the `es:` prefix, custom utilities, variants, and plugins. They cover JSX class attributes, `*ClassName` slot props such as `iconClassName`, and supported class helpers such as `clsx` and `cva`. `oxlint.config.ts` extends the plugin's default selectors rather than replacing them.

Run `bun run lint:fix` to remove duplicate classes and replace deprecated or noncanonical utilities. Unknown classes and conflicting styles need a manual decision and remain errors after autofix. Review the changes before committing. To limit fixes to one file, use `bun run lint:fix lib/components/button/button.tsx`.

Bun loads `lib/style.css` to sort classes using the `es:` prefix and project utilities. The Tailwind lint plugin does not enable its sorting or line-wrapping rules. Use `bun run fmt:check` as the read-only formatting gate; it also runs before linting. For targeted formatting, run `bun run fmt:files -- path/to/changed-file.tsx` with explicit file paths. Full-scope `bun run fmt` requires approval. Existing formatting violations remain blockers; do not suppress or bulk-fix them during tooling work.

Non-Tailwind theme and SVG marker classes are explicitly allowed by `better-tailwindcss/no-unknown-classes` in `oxlint.config.ts`. Extend that list only for classes defined or consumed by the project, not for unknown `es:` utilities.

## Spacing

The `es:` Tailwind utilities use a 1px spacing unit. For example, `es:p-16` sets 16px of padding. When migrating from the old scale, multiply numeric spacing values by four (`es:gap-4` → `es:gap-16`, `es:p-1.5` → `es:p-6`). Leave fractions like `es:w-1/2`, explicit values like `es:p-[1rem]`, and non-spacing utilities unchanged. Use an explicit `rem` value if the size should still scale with the root font size.

## Corner radius

The `es:rounded-*` scale uses numbers that match pixels at a 16px root font size. Replace the old names as follows: `xs` → `2`, `sm` → `4`, `md` → `6`, `lg` → `8`, `xl` → `12`, `2xl` → `16`, `3xl` → `24`, and `4xl` → `32`. The old `rounded-14` was an 18px alias; use `rounded-18`. The same mapping applies to directional utilities, such as `es:rounded-t-md` → `es:rounded-t-6`. `rounded-none`, `rounded-full`, and arbitrary values still work.

## Color themes

The two theme scales are `color-100` through `color-1600` and `gray-100` through `gray-1600`, in steps of 100. Use them with Tailwind utilities such as `es:bg-color-100` and `es:text-gray-1200`. Both scales follow the active palette and system color scheme. Add `es-uic-light` or `es-uic-dark` to `<html>` to force a mode for the whole page, or to a container to override it locally. The standalone `styles` entry follows the system preference by default. The `styles-admin` and `styles-editor` entries leave the WordPress page’s color scheme unchanged; use the explicit mode classes to opt in locally. Popovers and nested menus inherit their trigger’s color scheme and tint on first open. Explicit wrapper theme classes and inline styles take precedence. Without a trigger, they inherit from the portal container. For other portals, set the theme on `<html>` to cover the entire document. For tooltips, they pick up the anchor’s color scheme when they open, and primary tooltips also pick up its tint. Secondary tooltips stay neutral.

All existing `es-uic-theme-*` presets remain available. The default uses React Aria’s turquoise seed, and Purple uses its indigo seed. Most other colored presets use the corresponding React Aria seeds; Mist, Mauve, Olive, and Slate keep their low-chroma Tailwind seeds. Both scales use all 16 React Aria lightness stops. The first five colored stops scale chroma by the seed’s lightness; the remaining stops use the seed’s chroma directly. The `gray-*` scale and the monochrome preset stay neutral.

When migrating, replace `accent-*` with `color-*` and both `secondary-*` and `surface-*` with `gray-*`, using this shade mapping:

| Old shade | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| New shade | 100 | 200 | 300 | 400 | 500 | 900 | 1000 | 1100 | 1200 | 1400 | 1600 |

For a custom palette, apply `es-uic-theme-custom` and set `--es-uic-tint` on the same element. The ramp uses the seed’s hue and chroma, and its lightness moderates the first five stops:

```html
<div class="es-uic-theme-custom" style="--es-uic-tint: oklch(0.6 0.16 125)">
  <!-- Accent utilities use hue 125. -->
</div>
```

Use `es:bg-canvas` and `es:text-ink` for adaptive surfaces and text. Literal utilities such as `es:bg-white` remain the same in both modes.

## WordPress style isolation

`styles-editor` and `styles-admin` apply the reset only inside elements with the literal `es:css-reset` class. Put it on the Eightshift mount, not on `body` or a wrapper shared with WordPress controls. If overlays render outside the mount, use `PortalProvider` with a dedicated `portalElement` carrying the same class. The admin stylesheet no longer changes the page background when a reset wrapper is present; set a background on your mount in your app stylesheet if needed.

The standalone `styles` export still applies a page-wide reset. Starting in 9.0.1, only the standalone export sets the root color scheme; the WordPress exports leave it unchanged.

To opt into system dark mode for the block editor settings sidebar, import `@eightshift/ui-components/wp-overrides/dark-editor-sidebar` after `@eightshift/ui-components/styles-editor` in your editor entrypoint. The override leaves the top toolbar and editor canvas unchanged. Overlays rendered outside the sidebar do not inherit its color scheme.

## UI font

The library defaults to system fonts. To enable [Allo](https://allo.joshpuckett.me/) for sans-serif text or [DM Mono](https://fontsource.org/fonts/dm-mono) for monospace text, import either stylesheet once in the host app:

```ts
import '@eightshift/ui-components/font-allo';
import '@eightshift/ui-components/font-dm-mono';
```

The demo enables both by default. Turn off **Use custom fonts** in Demo settings to preview the system font stacks.

Allo uses full roundness (`ROND` 100) by default. Use `es:font-roundness-0` to opt out or `es:font-roundness-50` for partial roundness. `es:font-weight-450` sets numeric weight (`wght`, 100–900). These utilities pass integers through without clamping. System fonts honor `font-weight` but may not support roundness.

## Shared font assets

`styles`, `styles-editor`, and `styles-admin` no longer include font declarations. When upgrading from an older release, replace `styles-no-fonts`, `styles-editor-no-fonts`, and `styles-admin-no-fonts` imports (including direct asset paths) with `styles`, `styles-editor`, and `styles-admin`, respectively.

For hosts managing shared DM Mono assets, `fonts-manifest` exports `{ version: 1, fonts: [{ hash, file }], css }`. Each hash is a lowercase SHA-256 of the font bytes. Each file path is relative to `dist/assets/`, and the CSS uses matching `./fonts/<filename>` URLs. Validate the manifest, publish the font files at shared URLs, rewrite the URLs in the CSS, and load that CSS once instead of importing `font-dm-mono`. Allo is separate from this manifest.

### SmartImage worker hosting

SmartImage uses Vite’s default worker handling without any consumer configuration. Integrations that host the worker themselves can resolve `@eightshift/ui-components/smart-image-worker-manifest` to `dist/smart-image-worker-manifest.json`. The JSON has the shape `{ "version": 1, "worker": "./assets/image-analysis-worker-HASH.js" }`. Resolve `worker` relative to the manifest file and publish that asset from the same package build.

To use the hosted URL, intercept the built module `dist/components/smart-image/create-image-analysis-worker.js` and replace its named `createImageAnalysisWorker()` export with a factory returning `new Worker(hostedUrl, { type: "module" })`. SmartImage imports this module directly; integrations do not need to parse minified JavaScript.

## Who do I talk to?

If you have any questions or problems, please [open an issue](https://github.com/infinum/eightshift-ui-components/issues) on GitHub and we will do our best to give you a timely answer.

## Maintainers
Eightshift UI components is maintained and sponsored by
[Eightshift](https://eightshift.com) and [Infinum](https://infinum.com).

## License
Eightshift UI components are provided by [Team Eightshift](https://eightshift.com) at [Infinum](https://infinum.com). This is free software, and may be redistributed under the terms specified in the LICENSE file.

### Won't bring over from Frontend libs
- BlockInserter
- Responsive components (ResponsiveNumberPicker, ResponsiveSlider, ResponsiveToggleButton)
- PresetPicker
- TileButton - will deprecate
- WidthOffsetRangeSlider
