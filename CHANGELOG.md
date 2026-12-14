# Changelog for Eightshift UI Components.
All notable changes to this project will be documented in this file.

This projects adheres to [Semantic Versioning](https://semver.org/) and [Keep a CHANGELOG](https://keepachangelog.com/).

## [9.0.3] - 2026-12-14

### Fixed

- Carry trigger color scheme and tint into portaled popovers and menus, and protect standalone UI link colors from WordPress styles.
- Preserve keyboard focus rings and field shadows under WordPress resets across all stylesheet entrypoints. React Aria pointer focus no longer triggers the keyboard ring.
- Scope WordPress compatibility rules, including popover outline protection, to `body.wp-admin` so other hosts can customize controls.

## [9.0.2] - 2026-12-02

- Added an arrow to the **Selected items** popover in standard and async multi-selects.
- Added slide-and-fade transitions to menus and popovers and a shared highlight that slides between menu items, select options, **Clear all** in multi-selects and URL suggestions with a quick spring transition.

- Made the expand/collapse buttons in `Disclosure` and `List.Editable` circular.
- Fixed accessible names for radio and segmented option groups with text labels.
- Updated dependencies, including Motion 15. React and React DOM remain on 18.3.1.
- Fixed popover outlines and focus styling for UI Components fields in the WordPress editor stylesheet.

## [9.0.1] - 2026-12-02

- Improved Responsive action labels and focus, and kept the compact header visible.
- Preserved JSX submenu labels and fetched AsyncSelect options.
- Preserved explicit color modes and exported the dark sidebar override at its direct asset path.
- Made ColumnConfigSlider gutter chevrons thicker and centered the slider thumbs on the outer track borders.

- Replaced the Responsive overflow menu with an outlined Preview button and a mode menu in the expanded view. Full-size Responsive places the red-tinted Clear all overrides action at the end of the Default row. Expanded breakpoint rows use thin dividers instead of individual outlines. A row’s red-tinted Clear button appears only when that breakpoint has an override.
- Moved compact Responsive actions into a secondary-style ellipsis menu beside the title and restored standard popover styling with an arrow and no extra horizontal row padding. Kept breakpoint preview text at normal contrast.

- Refreshed the heading and paragraph icons in both the UI and block icon sets.
- Updated `ContextualHelp` triggers to use default Button sizing while staying fully rounded.
- Framed empty image pickers, added a muted image icon, and matched their default size to the 3:2 image preview.
- Placed the file icon beside the filename, strengthened the preview inset shading and kept its space reserved with a centered, muted file icon when empty.

- Hid the reorder grabber and blocked dragging for open `List.Editable` items.
- Kept reorderable list item controls on one row by default, with an `allowWrap` opt-in per item.
- Added an opt-in dark-mode override for the WordPress block editor settings sidebar.

- Added optional inline icons and subtitles to `ControlGroup.Section` labels and set the title weight to 500.
- Fixed inline and stacked selects overflowing narrow containers and lowered their default minimum width to 80px.
- Lowered the minimum width of Select popovers to 220px.
- Set the minimum space before the control to 16px in inline `BaseControl` layouts.
- Fixed `List.Reorderable` drag previews and accessible row names to use the row’s `textValue` or `label` instead of a generic item number.
- Fixed keyboard input inside editable and reorderable list rows. Use Tab to move between controls within a row.
- Fixed `AsyncSelect` losing its displayed selection after a search. Both async selects now accept `{ items: [...] }` by default, alongside arrays and legacy `{ jokes: [...] }` responses.
- Fixed WordPress styles overriding Eightshift text field focus styles and popover outlines.
- Centered the clear icon alongside its label in select dropdown footers. Changed the shared small text size from 12.5px to 12px, including clear-action labels.
- Stopped WordPress admin and editor stylesheet imports from changing the host page’s color scheme.
- Preserved accessible names for `OptionPicker.Menu` triggers when customizing trigger props.
- Fixed standalone `Disclosure` closing without notifying listeners when disabled, duplicate text input handlers, and custom Repeater add buttons bypassing item limits.

## [9.0.0] - 2026-12-01

- Updated Motion and build dependencies while retaining React 18 compatibility.

- Dimmed the current origin in unfocused URL fields, with a `fadeCurrentOrigin` opt-out. Inline URL fields hide the matching origin until hover or focus, with an accent-colored horizontal ellipsis (`⋯`) at rest and an animated fade on hover; use `hideCurrentOrigin` to override that behavior.

- Made `OptionPicker.Buttons` use the secondary ToggleButton style by default.

- Increased the Select dropdown maximum height from 260px to 276px.

- Matched Select group headings to `ControlGroup.Section` typography and accent color, with 8px of leading padding.

- Moved Select clear actions into the dropdown footer with a clear icon and neutral colors, and improved trigger layout for long selected labels.

- Lowered tab label font weight from 500 to 400 across all variants.

- Top-aligned icon sidebar tabs with 2px gaps and gave their 20px icons smaller rounded-rectangle backplates.

- Added optional CSS-only overflow fades to horizontal tab lists, enabled by default.

- Made `IntroCard` more compact and removed its drop shadow. It now uses a subtly accent-tinted background and inset border, and uses the large `EmptyState` text sizes with a lighter 450-weight title and its own text colors.

- Removed top padding from panels that are direct children of a tab panel.

- Centered the checkbox indicator in a 32 × 32px container without changing the indicator size.

- Added `ControlGroup.Section` for grouping full-width controls under an accent-colored section label, with extra spacing between adjacent sections.

- SmartImage now exposes a versioned worker manifest and a dedicated worker factory module for integrations that host the worker themselves. Default Vite worker behavior is unchanged.

- Fixed the Gutenberg sidebar width and toolbar button minimum width for the 1px spacing scale. The 320px sidebar override now applies to both the sidebar wrapper and the editor sidebar, without the legacy WordPress 6.x selectors.

- Color tokens now follow the system color scheme. Use `es-uic-light` or `es-uic-dark` to force a mode, or `es-uic-theme-custom` to generate a tint from one color. All tint presets remain available, with per-preset chroma for softer accents. The `color-*` and `gray-*` scales use all 16 React Aria shade stops.

- Published JavaScript is now compressed and minified by the production build.

- Added `Input.DatePicker`, `Input.DateRangePicker`, `Input.DateField`, and `Input.TimeField` with locale-aware keyboard editing, BaseControl layout, and shared styling for the calendar popovers.

- Loading spinners now use an accent-colored arc on a neutral track and stay still when reduced motion is enabled.

### Breaking changes

- WordPress editor and admin resets are scoped to `es:css-reset` mounts. Add the marker to the editor mount and any separate overlay container. The admin stylesheet no longer changes the page background automatically. See [WordPress style isolation](./README.md#wordpress-style-isolation).

- Published CSS no longer includes utilities used only by the demo. Compile any additional utilities used by your application in your own stylesheet.

- Removed the remaining `flat` props from `Button`, `ToggleButton`, `Switch`, `Toggle`, `IntroCard`, `Notice`, all four Select variants, `Checkbox`, `RadioButton`, `RadioButtonGroup`, `Slider`, `ColumnConfigSlider`, `Disclosure`, and `RepeaterItem`. Drop `flat` from existing calls, including any radio picker `wrapperProps` or `itemProps`. Components keep their default appearance.
- Replaced `MediaPlaceholder` with `EmptyState`. Use `label` or `subtitle` for the message and pass the former children as `actions`. Use `className` for sizing or a surrounding surface. `ImagePlaceholder`, `FilePlaceholder`, and `FilePickerShell` remain available.

- Removed `ImagePlaceholder`’s `flat`, `size`, and `style` props. It keeps the default appearance without an outer shadow. The preview defaults to 80×80px; replace `size='large'` with `className='es:size-160'` or use width and height classes for custom dimensions.

- `ColorSwatch` now defaults to 20×20px with a subtle border and no shadow. Remove the `flat` prop from existing usages; all swatches are now flat.

- Removed `size='small'` from `Button`, `Button.Glass`, and `ToggleButton`. Omit `size` to use the 32px default; `large` remains 40px.

- `ControlGroup.Item` now defaults to a softer `secondary` surface; `outline`, `primary`, `raised`, and `solid` remain available. Replace `accent` with `variant='primary'` and remove `elevated` and the old `primary` flag. Migrate v8 groups to `ControlGroup.Section`, remove item wrappers and `dividers`, and pass `hidden` to controls that support it or render them conditionally. Group titles now match section title typography with muted text.

- The `es:rounded-*` scale now uses [numeric corner-radius tokens](./README.md#corner-radius) instead of named sizes such as `sm`, `md`, and `xl`.

- The `es:` Tailwind spacing unit is now 1px. Multiply old numeric spacing values by four to retain the same dimensions at a 16px root font size (for example, `es:gap-4` becomes `es:gap-16`).

- [`Draggable`](./docs/components/draggable.md) no longer wraps each item by default. Attach `itemRef` to the item’s DOM root or pass `itemWrapper` to keep the wrapper.

The old component exports below were removed. Update imports and JSX as follows:

| Removed API | Replacement |
| --- | --- |
| `ToggleButton` types `default` and `simple` | Use `primary` (now the default) and `ghost`, respectively. See the [ToggleButton guide](./docs/components/button.md#togglebutton). |
| Legacy `Button` types | Use `primary`, `secondary`, `ghost`, or `outline`; apply tint classes for color and use `Button.Glass` for image overlays. See the [migration guide](./docs/components/button.md#migrating-from-older-button-types). |
| `Tabs` design props (`type`, `vertical`, `flat`) | Use [`Tabs` or a named variant](./docs/components/tabs.md): `Tabs.Segmented`, `Tabs.Pill`, `Tabs.Sidebar`, or `Tabs.IconSidebar`. For vertical pills, use `Tabs.Pill` with `orientation='vertical'`. |
| `ContainerGroup`, `Container` | Import `ControlGroup` and use `ControlGroup.Item` for each item. Standalone items still support `standalone`. |
| `OptionsPanel`, `OptionsPanelSection` | Use `ControlGroup` with `ControlGroup.Item` children. Map the old panel `title` to `label` and render `help` separately. Add `es:max-w-lg` to a `ControlGroup.Item` to retain the section width. |
| `OptionsPanelHeader`, `OptionsPanelIntro` | `PageHeader`, `IntroCard` |
| `ContainerPanel` | [`Panel` for layout only](./docs/migrations/container-panel.md). Compose headings, actions, toggles, or `Disclosure` separately as needed. Use conditional rendering instead of `hidden` if the panel should not mount. |
| `ComponentToggle` | [`Toggle` and conditionally rendered options](./docs/migrations/component-toggle.md) |
| `OptionSelect` | [`OptionPicker` variants](./docs/components/option-picker.md#migrating-from-optionselect) |
| `MatrixAlign` | `OptionPicker.Alignment` |
| `Select`, `AsyncSelect` | `OptionPicker.Select`, `OptionPicker.SelectAsync` |
| `MultiSelect`, `AsyncMultiSelect` | `OptionPicker.MultiSelect`, `OptionPicker.MultiSelectAsync` |
| `InputField` | [`Input.Text`, `Input.Search`, or `Input.TextArea`](./docs/components/input.md#migrating) |
| `NumberPicker`, `LinkInput` | `Input.Number`, `Input.Link` |
| `Expandable` | `Disclosure` |
| `TriggeredPopover` | `Popover.WithTrigger` |
| `ItemCollection`, `Repeater`, `DraggableList` | `List`, `List.Editable`, `List.Reorderable` |
| Callable `FilePickerShell` | `FilePickerShell.File` or `FilePickerShell.Image` |
| `OptionPicker.Radios design='segmented'` | `OptionPicker.Segmented` |

### Deprecated

- Deprecated `ResponsiveLegacy`. It remains available; see the [migration prompt for `Responsive`](./docs/migrations/responsive-legacy.md).

### Other changes

- Removed built-in forced-colors overrides. Components now rely on the browser’s forced palette; separate `prefers-contrast` styles remain in place.

- Restyled tooltips to follow React Aria’s Vanilla CSS example. They use the active accent color and a matching arrow by default, with a short fade-and-slide that respects reduced motion. The `variant` prop replaces `theme`: use `primary` (the default) for the accent surface or `secondary` for a high-contrast neutral surface with subtle backdrop blur. Tooltips use 6px vertical and 10px horizontal padding, with balanced wrapping for multiline text. Use `arrow={false}` to hide the arrow.
- `Modal` now follows React Aria’s Vanilla CSS example more closely, with a neutral backdrop, flat surface, 16px corners, and a bold title. The default width is capped at 500px. Interior horizontal padding is 12px on narrow screens and 20px on wider screens, with 24px of space above the actions.

- `ImagePlaceholder` keeps the same 12px frame and subtle inset shading in both states, so the image can fade in without the border or shadow shifting. `FilePlaceholder` offers `primary`, `secondary` (default), and `outline` icon backplates with 20×20px icons and an optional `subtitle` below the filename. Its `flat` prop has been removed. `EmptyState` offers `primary`, `secondary` (default), and `outline` backplates with 24px icons, plus a `ghost` variant with a 32px icon and 4px padding on each side. Its 16px medium-weight title sits above a 12px subtitle. Use `bordered` to add a subtle border.

- `ColumnConfigSlider` shows one box per column in a recessed tray, with a tinted selected range and contrasting resize grips. Drag the selected range or focus it and use the arrow keys to move it without resizing. The start and end handles resize the range independently; locking either edge disables whole-range movement.

- `GradientEditor` uses a wider color-stop track with numbered handles and a checkerboard behind transparent colors. Stops use `List.Editable` directly above the track. Each stop shows a color swatch and expands to reveal its color picker, with removal available in its overflow menu. A swatch button next to Add stop opens the full gradient preview without taking up space above the stop track. The stop editor and gradient options sit in separate groups without surrounding surfaces, with spacing between visible option rows. Radial and conic gradients use `OptionPicker.Point` for percentage-based center positioning.
- Restyled `Notice` with softly tinted surfaces, subtle outlines, and icon backplates. All six color schemes remain available.

- Made `ControlGroup.Item` flatter and more compact, with 10px group end caps, 4px inner corners, and vertically centered content at minimum height. Taller containers align content to the top, but inline rows up to 32px tall still center their labels and controls. Surfaced items have a 40px minimum height and 9px base padding, with 1px less on the leading side. The `compact` prop was removed. Containers get 2px of extra top padding when they grow taller than their minimum height. Field labels use the container’s padding without an extra text inset. Select trigger values keep their normal padding. Toggles inside containers rely on container padding rather than adding their own vertical label padding. RichLabel defaults to 20px leading icons and a 7px icon-to-label gap, including in BaseControl and Disclosure. `ControlGroup` uses a 3px gap between items. `List.Reorderable` uses compact, unboxed rows with 4px gaps and a highlight while dragging. Remove the `itemVariant` prop; use `itemClassName` for custom row styling. Menu separators have 4px of vertical margin on each side.

- Restyled sliders with continuous 8px inset tracks, round 22px thumbs with a tinted fill, crisp inset rim, and a neutral disabled surface, and offset keyboard focus outlines, inspired by React Aria’s Vanilla CSS example. Slider marker ticks use a higher-contrast neutral shade outside the highlighted range and switch to the on-accent color inside it. Slider endpoints keep their inward-aligned labels but omit ticks. Range fills, tooltips, and custom thumb content remain available.

- The `ControlGroup.Item` outline variant uses a double inset outline with a darker outer edge and a subtle inner highlight, tuned for light and dark modes.
- `SolidColorPicker` uses shadow-free color areas, tracks, and thumbs with offset keyboard focus outlines. Hex and channel values use the standard inset input style. The hex field and advanced-options button share an accessible group with a 1px overlap, and the button uses the same chevron as Select. The popover shows inline fields for the selected RGB, HSL, or HSB mode.
- Standalone inline `BaseControl` rows are at least 36px tall and vertically centered. Rows inside a `ControlGroup.Item` keep the container’s sizing and alignment.

- `Button`, `Button.Glass`, and `ToggleButton` use 20px icons at both sizes.

- Restyled single and multiple selects, including async variants, with a 32px default trigger minimum height, no hover change, an offset keyboard focus outline, a darker pressed and open state, and menu-style dropdowns and options. Disabled triggers use a flat gray fill with muted text and chevron. Dropdown search fields share the inset surface, keyboard focus outline, and clear button styling of search and URL inputs, with slightly rounder 10px corners and 2px less space above the results. Select trigger actions for clearing and reordering use the same compact button styling. Option and trigger subtitles use 11.5px text and sit 1px closer to their labels.

- Added `EmptyState` for empty lists and search results. URL suggestions use its compact layout when there are no matches.

- Restyled text, search, multiline, number, and link inputs with a shared inset surface, 13px text (12px in monospace fields), a 32px default minimum height for single-line inputs, and a 2px focus-visible outline offset by 2px. In dark mode, the border and bottom highlight stay above the inset shading. The invalid ring sits above all of these layers. Disabled inputs use a transparent fill, a muted outline, and no inset shading. Read-only inputs keep the standard appearance. Number input stepper buttons smoothly expand and fade on hover or focus, respecting reduced motion. Removed the `flat` prop from these inputs; drop it from existing calls.

- Prompt popovers use a subtle theme gradient and a top-aligned, tinted icon backplate, also available through `RichLabel`’s `iconBackplate` option. Titles have a 3px top margin when a subtitle is present. The built-in trigger and confirm buttons default to `primary`, and Cancel defaults to `outline`. These styles remain overridable.

- Restyled shared popover surfaces with 12px corners, a subtle outline and drop shadow, and a blurred backdrop with 90% background opacity in light mode and 85% in dark mode. Popovers default to 12px of inner padding; menus and submenus use 4px. Menu items have a 32px minimum height regardless of icon presence, a 1px gap, and 8px horizontal padding. Vertical padding is 8px per side, 7px with a leading icon, or 4px with a subtitle. Items use 18px leading icons, tighter line heights, and corners 4px tighter than the default popover. Menu items use solid highlights on hover and keyboard focus: accent for regular items, green for primary, and red for danger. Primary and danger icons are tinted at rest. Menu section titles use 12px semibold text. Submenu triggers stay gray while their submenu is open. Checkbox menu items use the same thicker checkmark as checkboxes, and radio menu items have a larger dot.

- Reduced the default toggle track to 33×20px and replaced toggle gradients with solid fills and radio-style inset shading. On press, the thumb stretches into a rounded rectangle toward the center of the track, or evenly in both directions when centered. The checked thumb has a track-colored rim.

- Restyled checkbox and radio indicators: both are 18px, with 5px checkbox corners, inner shading on enabled controls, no hover treatment, and a subtle 98% press scale. Checkmarks draw in and radio dots scale and fade, respecting reduced motion.
- Updated demo app and added a single-page component lab for comparing variants and states.

- Added opt-in batch selection and removal to `List.Editable` with `allowBatchSelection`.

- Migrated `List.Editable` and `List.Reorderable` to React Aria drag and drop, with keyboard handles and reduced-motion-aware reorder animations. `List.Editable` no longer deletes on drag-out; use the item menu’s Remove action instead.
- Added `DisclosureGroup`, which allows multiple open panels by default.
- Added `OptionPicker.Checkboxes` for visible multi-selection with optional Select all.
- Migrated Switch, Checkbox, RadioButton, and `OptionPicker.Alignment` to React Aria's field and button primitives. Toggle inherits the Switch migration.
- Migrated `OptionPicker.Select` to React Aria's `value` and `onChange` API. Select wrappers no longer expose React Aria's legacy selection props; use the wrapper's `value` and `onChange` instead.

## [8.5.0] - 2026-11-16

- Added opt-in font-free stylesheet exports: `styles-no-fonts`, `styles-editor-no-fonts`, and `styles-admin-no-fonts`, including explicit `dist/assets` paths.
- Added `fonts-manifest` with font file paths, SHA-256 hashes, and font-face CSS for consumer-managed shared font assets. Existing stylesheet exports still include fonts; shared-font loading requires consumer integration.
- Corrected Tailwind classes in components and the demo.
- Replaced Oxfmt with Bun formatting and native Tailwind class sorting. Repository formatting requires Bun 1.4.4 or newer; Oxlint remains the lint tool.

## [8.4.1] - 2026-11-03

- Updated dependencies (`motion` 14, `@wordpress/i18n` 7, React Aria, React Spectrum, `@dnd-kit/*`, Vite, Oxlint, Oxfmt).
- `motion` 14 and `@wordpress/i18n` 7 are bundled into `dist`, so consumers need no changes.
- Deferred the `Icon` loader catalogue until the first string icon is resolved, reducing startup JavaScript at the cost of one extra first-use request. Statically imported icon elements still render immediately.

## [8.4.0] - 2026-10-16

- Added Tailwind validation and autofixes to Oxlint for duplicate, deprecated, and noncanonical classes, including `*ClassName` slot props. Unknown utilities and conflicting styles are reported without automatic fixes.
- Fixed Tailwind class sorting in Oxfmt to load the project stylesheet and recognize the `es:` prefix.

## [8.3.0] - 2026-09-11

- Updated dependencies.
- Added `outline`, `outlineSelected`, `outlineDanger` `Button` variants.
- Added `outline` `ToggleButton` variants.
- Added new color themes (`red`, `magenta`, `yellow`, `mist`, `mauve`, `olive`, `slate`), available via `es-uic-*` classes and simplified color mappings
- Added `PromptPopover` component.

## [8.2.0] - 2026-09-04

- Updated dependencies.
- Added Oxlint and Oxfmt tooling.
- Added anti-slop lint rules and the corresponding agent skill.
- Replaced ESLint and Prettier with Oxc tooling.

## [8.1.0] - 2026-07-22

- Updated dependencies.
- Updated visuals of a couple of components.
- Fixed `menu` variant of `OptionSelect` not handling trigger button icon/label properly when there's no `value`.
- Added memoization to the `Icon` component.
- Added missing props in `Container` type definition (`accent`, `elevated`, `primary`, `isChild`, `compact`, `standalone`, `horizontal`, `centered`, `lessSpaceStart`, `lessSpaceEnd`).
- Fixed SSR compatibility of `unescapeHTML` helper function.
- Web worker-based utilities for image analysis are now only available in browser environments. If you try to use them in SSR, they will return `null` instead of throwing an error.
- Tweaked `OptionsPanel` and `OptionsPanelSection` to use `ContainerGroup` and `Container` for consistency.
- Removed `icon` and `subtitle` props from `OptionsPanel`.

## [8.0.0] - 2026-06-02

- Updated dependencies.
- Rewrote the package to TypeScript.
- You can now have `actions` in `BaseControl` even when it's `inline`.
- Added `ContextualHelp` component for nicely formatted inline icons.
- `Popover` can now show an arrow pointing to the trigger element, with the `showArrow` prop.
- Added 1 UI icon and updated 2.
- (**BREAKING**) Renamed the `text` prop to `label` in `Spacer`.
- (**BREAKING**) Renamed the `columnGuttersLR` icon export to `columnGuttersLr`.

## [7.3.0] - 2026-04-24

- Updated dependencies.
- Fixed minor layout issues with `Tabs`, `Radio`, and `Checkbox`.

## [7.2.1] - 2026-04-17

- Updated dependencies.
- Fixed `Tabs` breaking when `TabList` contains a single `Tab`.

## [7.2.0] - 2026-04-01

- Updated dependencies.
- Optimized font loading.
- Removed `analyzeImage`, `analyzeImageAsync`, `analyzeImageData`, and `checkTransparency` helpers; and legacy image analysis worker. (`SmartImage` is not affected by this change)

## [7.1.0] - 2026-03-30

- Updated dependencies.
- Fixed issue with Select components and invalid objects as values.
- Fixed empty icons something leaving empty spaces in some components that use `RichLabel`.

## [7.0.0] - 2026-03-25

- Updated dependencies.
- (**BREAKING**) Refactored icons - now, instead of all icons living in a single `icons` object, they're all separate imports, which will allow tree-shaking and similar peformance optimizations.
  - For simpler usages, just replace `icons.iconName` with `iconName` (e.g. `icons.add` -> `add`).
  - For dynamic usages, use the `Icon` component (e.g. `icons[iconName]` -> `<Icon icon={iconName} />`).
- Added `Icon` component for dynamic icon rendering. It also supports a `fallback` prop in case the provided name doesn't match any icon, which can be used to e.g. render a default icon or a custom SVG.
- Performance optimizations in `AnimatedVisibility`, `Container`, `Checkbox`, `InputField`, `NumberPicker`, `PortalProvider`, `DraggableList`, `LinkInput`, `Radio`, `Repeater`, `Switch`, `ContainerPanel`, `Select`, `AsyncSelect`, `MultiSelect`, and `AsyncMultiSelect`.
- Fixed `exports` list in package.json.
- Added separate export for `JsxSvg`: `import { JsxSvg } from '@eightshift/ui-components/jsx-svg';`
- Re-enabled full ESLint config for React.
- Migrated `SmartImage` to the new version and removed `__SmartImageNext`.
  - These SmartImage analysis settings are no longer supported through `imageAnalysisSettings`: `lightnessThreshold`, `yFrom`, `yTo`, `maxSize`, and `alphaThreshold`.
  - `colorCount` image analysis setting is now `numColors`.
  - `onAnalysisComplete` now provides source metadata. The callback now receives onAnalysisComplete(result, { source }), where source can be either `worker`, `cache`, or `analysisData`.
- Removed `__useSmartImageNext` from `FilePickerShell`.

## [6.3.0] - 2026-03-19
- Updated dependencies.
- Slightly adjusted secondary colors in color themes.
- Fixed issue with array values in `Select` and `AsyncSelect` causing a bug.
- Updated fonts.

## [6.2.0] - 2026-02-19
- Updated dependencies.
- Fixed input fields being overriden in Gutenberg in a couple more of cases.
- Added `endIcon` prop to `RichLabel`.
- Added grouping support for all `Select` variants via `groupKey` and `groupValueMapping`.
- You can now group items in Select components by a specific key using `groupKey`, and customize headers with icons or subtitles via `groupValueMapping`. For remote data, use `getGroup` to dynamically assign items to groups.
- Search text will now auto-clear in Select components when you close the dropdown.

## [6.1.1] - 2026-02-18
- Updated dependencies.
- Fixed AsyncMultiSelect not updating the selected values properly when using search.

## [6.1.0] - 2026-02-13

- Updated dependencies.
- Fixed input fields being overriden in Gutenberg in a couple of cases.
- Fixed `NumberPicker` input padding being overriden in Gutenberg in a couple of cases.
- Added `__SmartImageNext`, a future replacement for the existing `SmartImage` component. Currently in test phase. Can be enabled in `FilePickerShell` with the `__useSmartImageNext` prop.

## [6.0.13] - 2026-02-06
- Updated dependencies.
- Improved `FilePickerShell` display with transparent images that are light.
- Added prefixing for internal TailwindCSS variables (--tw-*) to prevent conflicts with other Tailwind installs.

## [6.0.12] - 2026-01-30
- Added 6 UI icons.
- Fixed default item size in `ResponsiveLegacy`.
- `Slider` now shows a tooltip when you hover a slider thumb.
- Fixed `Menu` popover prop passthrough.

## [6.0.11] - 2026-01-20
- Optimized `Draggable` reordering logic and improved performance.

## [6.0.10] - 2026-01-20
- Removed legacy ReactDND dependencies.
- Fixed issue with `Draggable`.
- Tweaked `Expandable` content spacing and added `contentWrapClassName` prop for more control over inner content wrapper styling (if needed).

## [6.0.9] - 2026-01-16
- Updated dependencies.
- Improved `Modal` layout with scrolling content.
- Added `width` prop to `Modal` to set the modal width (`default` and `wide` options).
- Optimized a couple of animations and menu/popover contrast in some cases.

## [6.0.8] - 2025-12-11
- Fixed issue with `Repeater` when IDs are not set or unreliable.
- `id`s are not required in `Repeater`, `Draggable`, and `DraggableList` items anymore.
- Slightly tweaked `Expandable` animation.

## [6.0.6] - 2025-12-09
- Updated dependencies.
- `Tabs` now support passing manual IDs to `Tab` components via the `id` prop. If not provided, IDs will be generated automatically.
- Fixed a couple of UI bugs in `MultiSelect`, `AsyncMultiSelect`, and `DraggableList`.

## [6.0.5] - 2025-12-05
- Updated dependencies.
- Improved Select components hit targets.
- Tweaked `FilePickerShell` to still provide children when there's an error in image loading/analysis.
- Tweaked cursors in certain components.

## [6.0.4] - 2025-11-26
- Fixed `ColumnConfigSlider` handle alignment when min/max values are reached.
- Added white background color to `#wpwrap` in admin styles when `es:css-reset` is used.
- Added text selection styles to `es:css-reset`.
- Added a `randomId` helper function for generating variable-length (unsecure) random IDs for things like element keys and IDs.
- As previously, `clsx` export exports the `clsx/lite` version. If needed, the full version of `clsx` can now be imported from the `utilities` export as `clsxFull`.
- `LinkInput` can now also be made `inline`.

## [6.0.3] - 2025-11-24
- Updated dependencies.
- Fixed `MultiSelect` reordering when `simpleValue` is used.
- Fixed `NumberPicker` width calculation when `placeholder` is used and some edge cases.

## [6.0.2] - 2025-11-21
- `Container` updates
  - Added `centered` prop to vertically center content (you might need to make inner content flex grow or fill width).
  - Added `lessSpaceStart` and `lessSpaceEnd` props for more control over horizontal padding.
  - Tweaked accent shade.
- `ContainerGroup` now supports a `label` prop to label the group.
- Fixed `DraggableList` item z-index while dragging.
- `Menu` now supports the `hidden` prop to programmatically hide the component.
- `OptionsPanelHeader` has set title margins to prevent overrides.
- `RichLabel` doesn't have the `noColor` prop anymore - it's now the default behavior.
- Improved `SmartImage` analysis reliability.
- Updated dependencies.

## [6.0.1] - 2025-11-14
- Fix output issue with `ContainerGroup` passed components.

## [6.0.0] - 2025-11-14
- Updated dependencies.
- Reworked visuals of most controls.
- **(BREAKING)** Removed legacy `react-select`-based `Select`, `AsyncSelect`, `MultiSelect`, and `AsyncMultiSelect` components. `SelectNext`/`AsyncSelectNext`/`MultiSelectNext`/`AsyncMultiSelectNext` are dropping the `Next` suffix and becoming the main select components. Please check all usages and update accordingly.
- `OptionSelect` now supports `sectionIcon`, `sectionSubtitle`, and `sectionEndIcon` in the `menu`, `submenu`, and `standaloneMenuItems` variants to expand options for section headers.
- Added 3 `Button` types: `simple`, `selectedSimple`, and `dangerSimple`
- Added `simple` style to `ToggleButton`
- Added new `AnimatedVisibility` animation: `scaleSlideFadeSlight`
- Added `flat` prop to most components, to allow disabling shadow when e.g. nesting components.
- **(Semi-breaking)** changed `NumberPicker` sizes to match `InputField` sizes. `'compact' | 'small' | 'default'` -> `'small' | 'medium' | 'default' | 'large'`
- `Button` will now horizontally center its content, regardless of whether an icon is set
- Added 5 UI icons, updated 1.
- Deprecated `ComponentToggle` component. Use an alternate toggle + layout solution instead.
- `Expandable` will now adapt its border radius to surrounding components. You can disable this with the `standalone` prop.
- `SmartImage` will now fallback to synchronous analysis if async (web worker-based) analysis fails.
- `SmartImage` now has a `verbose` prop to optionally log extra debug info in case of errors.
- Removed `border` prop from `OptionsPanelIntro`.
- Added `noBackdrop` prop to `Modal`.
- `Slider` updates (besides new design)
  - `trackBgGradientSupport` prop to enable gradient backgrounds support for tracks.
  - `trackContainerStyle` prop to pass custom styles to the track container.
  - Improved marker generation for negative values.
  - Added tooltip while dragging slider handles (customizable with the `tooltipContent` prop).
- `Switch` now supports `small` and `medium` sizes.
- Added `Container` and `ContainerGroup` components for visually grouping controls.
- `Tabs` updates
  - Added `underlineSecondary`, `chips`, and `bubble` layouts.
  - Removed `pillInverse`, `pillCompactInverse`, `pillOutline`, and `pillCompactOutline` layouts.
- `ContainerPanel` updates:
  - - no border by default, can be re-enabled with the `topBorder` prop.
  - `accentLabel` and `accentIcon` props to optionally tint title and icon.
  - `noLabelInset` prop to not inset the label slightly, for better alignment with rounded containers.
- **(BREAKING)** Gutenberg override styles are now modular - you can import only what you need:
  - `@eightshift/ui-components/dist/assets/wp-font-enhancements.css` -> `@eightshift/ui-components/dist/assets/wp-overrides/replace-fonts.css`
  - `@eightshift/ui-components/dist/assets/wp-ui-enhancements.css` ->
    - `@eightshift/ui-components/dist/assets/wp-overrides/fix-label-text-case.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/increase-sidebar-width.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/make-block-messages-nicer.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/restyle-tooltips.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/round-corners.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/unify-button-sizes.css`
    - `@eightshift/ui-components/dist/assets/wp-overrides/allow-full-width-blocks.css`

## [5.6.1] - 2025-10-21
- Removed `sha256` and `sha224` from `utilities` export due to compatibility issues.
- Added `simpleHash` and `cyrb64Hash` hash functions.
- Replaced `sha256` with `cyrb64Hash` for image analysis caching.

## [5.6.0] - 2025-10-21
- Updated dependencies.
- Added new helpers for checking transparency/image dominant colors that run on separate threads using web workers.
- Image analysis will now cache results in LocalStorage for faster subsequent loads.
- Changed `SmartImage` analysis to use new async helpers for better performance.
- `SmartImage` can now have the analysis results provided externally via the new `analysisData` prop, if data is available externally.
- Tweaked `FilePickerShell` file style.
- Added `Spinner` component (from the `icons` import).
- Tweaked library production build minification options.
- `sha256` and `sha224` are now available in the `utilities` export.

## [5.5.0] - 2025-10-10
- Added `SmartImage`
- Updated `FilePickerShell` to use `SmartImage`
- `FilePickerShell` no longer uses the `fileName` prop, use `url` instead (full URL or filename with extension can be provided)
- Added 4 new general helpers (available in the `utilities` export):
  - `analyzeImage` - analyzes an image and returns its dominant colors and whether it has transparency
  - `checkTransparency` - checks if an image has transparency
  - `getFileExtension` - extracts the file extension from a URL or filename
  - `isColorDark` - checks if a color is dark or light
- Added 2 new UI icons

## [5.4.0] - 2025-10-07
- Added `FilePickerShell` component
- Added 4 new `Button` types: `glass`, `glassDark`, `dangerGlass`, and `selectedGlass`
- Added `flat` prop to `Button`
- Updated dependencies

## [5.3.3] - 2025-09-25
- Added `event.stopPropagation` by default on `MenuItem`s. This can be overridden with the new `onClickNative` prop, which receives the native click event.
- Fixed `ToggleButton` styles.
- Added 9 UI icons.
- Tweaked `pending` behavior in `Button` to prevent layout shifts.

## [5.3.2] - 2025-09-23
- Updated dependencies.
- Fixed some JSDoc typedef imports not being preserved in production bundles.

## [5.3.1] - 2025-09-19
- Fixed some JSDoc typedefs not being preserved in production bundles.

## [5.3.0] - 2025-09-18
- Updated dependencies.
- Fixed `RichLabel` and `MenuItem` icon shrinking in some instances.
- Made `Menu` size fixed to prevent layout shifts. You can remove the fixed width with `manualWidth` prop, but there will still be a max limit.
- Tweaked Popover classname passing in `Menu`.
- `MenuItem` now supports `subtitle`.
- Slightly adjusted icon sizes across components to improve sharpness.
- Fixed `onAfterItemRemove` errors in `Draggable` and `DraggableList`.
- Added new `MenuSectionHeader` component (decorative).
- Added 4 UI icons.
- Improved code completion for nested prop passthroughs in various components (e.g. `triggerProps` in `Menu`).
- `Checkbox` now support `icon` even without `alignEnd`.
- Tweaked some animations in `AnimatedVisibility`.
- Slightly adjusted `Notice` spacing.
- Added ability to pass `labelClassName`, `subtitleClassName` and `labelSubtitleWrapClassName` to `RichLabel`.

## [5.2.1] - 2025-07-28
- Added the option for custom fetch functions in `AsyncSelectNext` and `__AsyncMultiSelectNext`.

## [5.2.0] - 2025-07-23
- Updated dependencies.
- Added experimental MultiSelect and async MultiSelect components (`__MultiSelectNext` and `__AsyncMultiSelectNext`).

## [5.1.4] - 2025-07-15
- The 'Duplicate' button can now be disabled in `Repeater` with the `noDuplicateButton` prop
- The 'Duplicate' button will now be disabled if `addDisabled` is `true`
- Fixed doc comments for `SelectNext` and `AsyncSelectNext`

## [5.1.3] - 2025-07-14
- Fixed some icons missing dynamic colors
- Added tiny bit of space to `Notice` subtitle
- Tweaked compact `Tabs` spacing
- Added `pillOutline` and `pillCompactOutline` variants of `Tabs`
- Updated `Notice` styling

## [5.1.2] - 2025-07-10
- Updated dependencies
- Fixed a couple of bugs in `SelectNext` and `AsyncSelectNext` and added missing prop docs
- `Menu` now support the `disabled` attribute

## [5.1.1] - 2025-07-02
- Added slot for actions next to the close button in Modal (`headerActions` prop).
- Fixed `monospaceFont` not working with multiline `InputField`s.
- Added 2, updated 16 UI icons.

## [5.1.0] - 2025-06-27
- Added `isString` helper function
- `__ExperimentalAsyncSelect` and `__ExperimentalSelect` improvements:
  - Reworked components to look and work better
  - Added `customDropdownArrow` prop
  - Now fully feature-complete with previous `react-select` implementations
  - [BREAKING] **Renamed to `AsyncSelectNext` and `SelectNext`**, please update imports accordingly
- Tweaked `Popover` and `LinkInput` popover enter/exit animations
- Twaeked `Switch` styling when `disabled`
- Tweaked `react-select` defaut styles to better match new components
- `InputField` with type `search` will now clear on `Esc` on Firefox too

## [5.0.10] - 2025-06-24
- Fixed more incorrectly parsed SVG elements in `JsxSvg`

## [5.0.9] - 2025-06-23
- `JsxSvg` improvements:
  - Fixed improper handling of `linearGradient`s
  - Added automatic ID randomization for `id`s withing SVGs (disableable with `noIdRandomization`, prefix configurable with `idRandomizationPrefix`)
  - Added prop passthrough

## [5.0.8] - 2025-06-23
- Improved `LinkInput` performance and responsiveness
- Added a default background to `InputField` so it looks good standalone
- Updated dependencies

## [5.0.7] - 2025-06-18
- `LinkInput` will no longer generate suggestions for relative URLs.
- Fixed font loading.

## [5.0.6] - 2025-06-12
- Added new `submenu` and `standaloneMenuItems` variants to `OptionSelect` for easy sub-menus or radio button menu items.
- Added `keepOpen` option to `SubMenuItem`.

## [5.0.5] - 2025-06-12
- Added a `PortalProvider` component that allows changing the target for transient components like menus, popovers, etc.

## [5.0.4] - 2025-06-12
- `Modal` improvements:
  - Now works properly in *controlled* mode (opening controlled by an external variable) - also provides `onOpenChange` so you can update your state when closing is requested
  - New design for header when `title` is added and floating close button when no title is provided
  - Optional footer action area via the `actions` prop
  - `headerClassName`, `actionsClassName`, and `contentContainerClassName` for more customization options
  - `...rest` props are now properly passed through
- `HStack` and `VStack` now have an `as` prop so they can be rendered as other tags (vs. the default `div`)
- `Button` improvements:
  - Added a new `Button` style: `selectedGhost`
  - There's now a `pending` prop to indicate that the button is waiting for a pending action. The ARIA label (default: "Loading") can be customized with the `pendingAriaLabel` prop.

## [5.0.3] - 2025-06-10
Co-authored with @piqusy

- Fixed Select components options going off screen in long lists.
- Remove duplicate prop doc for `ComponentToggle`.
- Fixed `Repeater` items being draggable when expanded.
- Fixed `headerProps` prop in `Expandable`.
- 'Drag to remove' can now be disabled in `Repeater` with the `noDragToRemove` prop.
- Tweaked some visual elements of components.

## [5.0.2] - 2025-06-09
- Updated dependencies.
- Optimized `LinkInput` performance and prevented initial network requests if the value was empty.
- Added 5 new UI icons.

## [5.0.1] - 2025-05-08
- Updated dependencies.

## [5.0.0] - 2025-05-07
- [**NOTE**] This version reverts to React 18 due to WP not being ready yet.
- Updated dependencies.
- `tooltip` in `ToggleButton` works like on regular `Button` now.
- Added `aria-label` to `ComponentToggle`'s switch (customizable).
- Expanded `ColorSwatch` with ability to pass gradient as `className`, together with `customGradient`.
- Improved `LinkInput` suggestions popup reliability.
- `Responsive` (and its variants) can now take a `className`, which is passed to its `BaseControl`.
- Fixed `Slider` marker generation for tiny steps (< 1). Marker generation step can now also be configured with `markerStep`.

## [4.0.0] - 2025-03-18
- [**BREAKING**] Updated to React 19.

## [3.0.1] - 2025-03-18
- Fixed `RadioButton` and `Checkbox` label roles.
- Fixed `Tabs` in `vertical` mode having extra margin on tab content.
- Updated dependencies.

## [3.0.0] - 2025-03-11
- [**BREAKING**] Fixed how `Responsive`'s (+ `MiniResponsive`) desktop-first mode works. To use previous behavior, add `useLegacyDesktopFirst`. Mobile-first is unaffected.
- Tweaked `ContainerPanel` so it doesn't animate on first mount.
- `ContainerPanel` now supports the `hidden` attribute.
- Fixed bug in `ContainerPanel` that in certain cases didn't pass through `className`.
- Tweaked admin styles to also encompass body.
- Added compact pill styles to `Tabs`.
- Added 1 block icon.
- Added 7 UI icons.
- Updated 1 UI icon.
- `Repeater` now has an option to expand/collapse all child panels at once. You can disable it with `noExpandAllButton`.
- `Repeater` now has an extra slot for 'More options' dropdown.
- Tweaked `Tooltip` entrance animation.
- Increased `Toggle`/`Switch` spacing a bit.
- Removed legacy `illustrations` from icons.
- `Tab` now has an `invisible` prop, which allows hiding a tab without unmounting it, which could cause errors.
- Updated dependencies

## [2.0.2] - 2025-01-28
- Fixed `alignIconToTitle` in `Notice`
- Fixed `Tooltip` animation in left/right variants
- Fixed disabled state not showing in `Switch`(/`Toggle`)
- Fixed `Expandable` issue with expanding via keyboard
- Reworked some focus states across various components to make them look better and work nicer
- Update `dnd-kit` helper within `Draggable`

## [2.0.1] - 2025-01-27
- Tweaked CSS reset scoping.
  - `~@eightshift/ui-components/dist/assets/style-admin.css` should be used for the admin area - **CSS reset can be opt in** via `es:css-reset`, cascade layers are not used, styles are prefixed
  - `~@eightshift/ui-components/dist/assets/style-editor.css` is used for the block editor - cascade layers are not used, styles are prefixed to avoid block editor conflicts
  - `~@eightshift/ui-components/dist/assets/style.css` is for everything else - uses cascade layers and style prefixing
- Fixed `Expandable` button hover when disabled

## [2.0.0] - 2025-01-27
**Breaking changes ahead!**
- Updated dependencies.
- Upgraded to TailwindCSS 4.
  - All `es-uic-` classes are now `es:`
  - `!important` modifiers should now be at the end of the class name, instead of at the beginning (e.g. `es-uic-static` -> `es:static!`)
  - Removed `font-geist` class, use `es:font-sans` instead
  - Updated design of most components.
- Added an option to theme the accent color of the components.
- Replaced `tailwindcss-animate` with `tailwindcss-motion`
- Removed `ListBox`
- Added 2 new Tabs variants (`pill` and `pillInverse`)
- CSS reset and Gutenberg overrides are now automatically managed, no extra config needed
  - for the editor and admin areas: import `~@eightshift/ui-components/dist/assets/style-editor.css` (doesn't use cascade layers and prefixes styles to avoid block editor conflicts)
  - for other uses: import `~@eightshift/ui-components/dist/assets/style.css` (no prefixing, uses cascade layers)
- Fonts are now built-in and automatically managed, remove any `~@eightshift/ui-components/dist/assets/fonts.css` imports
- `ColorPicker` now supports adding custom options below colors via the `extraOptions` prop
- Added 2 new UI icons
- `InputField`s can now be `inline`
- Simplified `MatrixAlign` (`popoverPosition` prop is no longer supported)

## [1.9.1] - 2024-12-17
- Downgraded from React 19 to React 18.

## [1.9.0] - 2024-12-17
- Rewrote `Expandable` and `ComponentToggle` to use new React Aria disclosure components.
- Deprecated `noFocusHandling` from `Expandable`.
- Reworked `AnimatedVisibility` to use native CSS animations instead of Motion.
- Made `Checkbox` checkmark a bit thicker.
- Tweaked `ContainerPanel` animations.
- Added 2 UI icons.
- Updated dependencies.

## [1.8.0] - 2024-11-22
- `JsxSvg` now supports `aria-hidden` prop
- `JsxSvg` now support passing custom dynamic props to the output SVG.
- Added `__ExperimentalSelect` and `__ExperimentalAsyncSelect` as preview version of future select components. Please try them out and report any issues!
- Updated dependencies.

## [1.7.2] - 2024-11-14
- Re-publish of `1.7.1`, as it didn't properly publish.

## [1.7.1] - 2024-11-14
- Fixed truncate helper when the input is empty.
- Added 2 new UI icons and 3 new block icons.
- Updated dependencies.

## [1.7.0] - 2024-10-09
- Updated dependencies.
- `Repeater`, `Draggable`, `DraggableList` and `ItemCollection` will now behave better when `undefined` is passed as value.
- Fixed overlap issues with `Select` components.
- Improved `ColorPicker` grouping logic and made grouped menu more compact.
- Added `MiniResponsive` for cases you need to use a `Responsive` in a limited space. Works best with `OptionSelect` or other `Button`-like components!
- Fixed `Spacer` not applying `className` in some cases.
- Tweaked `MediaPlaceholder` colors a bit.
- `MediaPlaceholder` can now have any child items passed. They are rendered below the label and icon.

## [1.6.1] - 2024-09-30
- Fixed `clearable` not working in Select components.
- Fixed `Tabs` tab alignment when in horizontal mode.
- `OptionsPanel`, `OptionsPanelSection`, and `OptionsPanelHeader` now support the `hidden` prop.
- Tweaked `OptionsPanelHeader` title font.
- Tweaked some default Gutenberg overrides to do WP 6.6 changes.
- Reverted `position: relative` overlap tweak by @piqusy, as it caused layout issues in some cases. `z-index: 50` should still make it OK.

## [1.6.0] - 2024-09-27
- Updated dependencies.
- `ColorPicker` now has better UX when set to `clearable`.
- Made `clearable` variant of `ColorPicker` less confusing.
- Reworked `Draggable`, `DraggableList`, and `Repeater` to improve user experience.
- `Draggable` is now much easier to use.
- `Repeater` now supports "drag outside to delete item", custom menu items for each item, a settable max number of items, and there's a *Duplicate* option now on items.
- Fixed `Draggable` not working.
- Removed `swapy` dependency.
- Made `OptionsPanel` a bit wider.
- Added `OptionsPanelHeader`.

## [1.5.1] - 2024-09-18
- Fixed select components overlaps in some cases (by @piqusy).
- Added `noExpandButton`, `noLabel`, `noUseToggle`, and `hideUseToggleOnExpand` to `ComponentToggle`.

## [1.5.0] - 2024-09-11
- Updated dependencies.
- (**breaking-ish**) Tweaked CSS reset to ignore whole WP admin by default. You'll need to add `es-uic-has-css-reset` to enable it where needed.
- Reworked `DraggableList`, now using a new animation library for a more fluid experience.
- There's now also a `DraggableListItemHandle` that can be placed anywhere within `DraggableListItem` to mark the drag area.
- `DraggableListItem` will now hide the label properly if `title`, `icon` and `subtitle` are not sent
- `DraggableList` now supports a `labelAsHandle` prop to constrain dragging just to the label, instead of the whole item (not compatible with a custom handle!)
- Made `Switch` transforms harder to override by accident from an external source.
- Slightly tweaked `Repeater` styling.
- `LinkInput` should work properly now if `fetchSuggestions` is not passed.
- `LinkInput` will not show suggestions when the field is empty. You can opt out into that with `showSuggestionsWhenEmpty` (could be useful if you have a default list of suggestions).
- Added `Draggable` component for more random layouts.
- Added `ItemCollection` component to get rid of those pesky `.map`s in the editor.

## [1.4.7] - 2024-08-16
- Disabled focus handling in `Expandable` due to Gutenberg conflicts.
- Fixed `LinkInput` external value not previewing.
- Added `truncateEnd` text helper.
- Fixed drag markers not disappearing in `Repeater` when an item is expanded.
- Tweaked `NumberPicker` to make sure it always looks OK (thanks WPML).

## [1.4.6] - 2024-08-08
- Fixed an issue with item saving within some variants of `Select` components.
- Slightly tweaked menu and popover entry animations.
- Removed erroneous outline when Menu is open.
- Fixed `aria-label` passthrough in `OptionSelect` when variant is set to `menu`.
- Updated dependencies.

## [1.4.5] - 2024-07-30
- Added a couple of WP6.6-specific Gutenberg overrides.
- Improved `Repeater` add button reliability.
- Added boolean `tooltip` value to `Button` and `OptionSelect` that will match `aria-label` if set.
- `InputField` can have classes passed to the component wrapper with `wrapperClassName`.

## [1.4.4] - 2024-07-26
- Reduced update rate in `Repeater` to reduce re-renders.

## [1.4.3] - 2024-07-26
- Fixed `updateData` in `Repeater` that gets passed to child items.
- Tailwind's CSS reset will now be ignored with in containers that have a `es-uic-no-css-reset` class applied. Also, the reset is disabled for WP admin tables (`.wp-list-table`). If you need to include a reset "island" within a container that had `es-uic-no-css-reset` applied, you can add a `es-uic-has-css-reset` to re-enable it for that container.

## [1.4.2] - 2024-07-26
- Added missing import in `NumberPicker`.
- Improved `Repeater` behavior and reliability.
- Added missing empty state in `Repeater`.

## [1.4.1] - 2024-07-26
- Fixed popover flashes in `LinkInput` if there's less than 4 characters.

## [1.4.0] - 2024-07-26
- Updated dependencies.
- Fixed `MultiSelect` item bug when using `simpleValue`.
- Updated Gutenberg overrides.
- Tweaked `Button` icon size when size is set to `small`.
- Fixed height of separator when using extra controls with `NumberPicker` and a custom size is set.
- `es-uic-shrink`, `es-uic-shrink-0`, `es-uic-grow`, `es-uic-grow-0`, `es-uic-flex-1`, `es-uic-flex-auto`, `es-uic-flex-initial`, and `es-uic-flex-none` will always be available.
- `MultiSelect` and `AsyncMultiSelect` multi-value item containers now have a maximum width set to prevent overflows with long titles.
- Rewrote `LinkInput` so it is less in the way when entering URLs.
- Rewrote `Repeater` to use React DNDKit until React Aria fixes issues with interactive elements inside `GridList`s.
- `Expandable` will now close if disabled while open.
- A new transition has been added to `AnimatedVisibility` - `fade`.
- Added 6 new UI icons.
- Increased contrast of `ContainerPanel` title and icon.

## [1.3.2] - 2024-07-23
- Tweaked `OptionSelect` rich label style.

## [1.3.1] - 2024-07-19
- Tweaked Gradient editor layout.
- Tweaked Gutenberg tooltip style.

## [1.3.0] - 2024-07-19
- Added the `Modal` component.
- Fixed Gutenberg tooltip style.

## [1.2.3] - 2024-07-17
- Adds missing doc comment for `hide` prop in `Button`.
- Added a couple of styles for Gutenberg overrides.

## [1.2.2] - 2024-07-09
- Fixed bug with `ContainerPanel`

## [1.2.1] - 2024-07-05
- Added grab cursors for slider component thumbs to improve visual feedback.
- Improved `ColumnConfigSlider` label generator.

## [1.2.0] - 2024-07-04
- Fixed bug with clearing `Select` components
- Fixed loading state padding in `Select` components
- Fixed JSDoc blocks in couple of components
- Fixed border colors in `Expandable`, `MenuSection`, segmented `RadioButtonGroup`, and `Select` components
- Fixed `InputField` not passing `type`
- Fixed style of indeterminate `Checkbox`
- Tweaked spacing of `Slider`s without markers
- Added an option to disable advanced options in `SolidColorPicker`
- Added a placeholder in the Angle input within the `GradientEditor` when the default direction presets are used.
- Improved `ContainerPanel` behavior when toggling `use` externally.
- Fixed font size of `OptionPanel` help text.
- Improved `ResponsivePreview` behavior and added auto-detect for desktop-first from value.

## [1.1.4] - 2024-07-01
- Same as `1.1.3`, just resolving some publishing issues

## [1.1.3] - 2024-07-01
- Added spacing to `endIcon`s in Menu items.
- Tweaked auto-fix of Select components, now they don't need explicit `id`s in items.
- Fixed small tooltip bugs in `ResponsiveLegacy`.
- Tweaked tooltip opacity and blur amount.
- Updated dependencies.

## [1.1.2] - 2024-06-29
- Added missing margin in Select components.
- Removed ESLint React (Hooks) temporarily, as they're not fully compatible with ESLint 9.
- Added a disabled state for selected `RadioButton`s.

## [1.1.1] - 2024-06-26
- Removed `prepare` step from `package.json`.

## [1.1.0] - 2024-06-25
- Migrated to ESLint 9.
- Updated dependencies.
- Switched from Babel to SWC.
- Cleaned up ESLint issues.

## [1.0.6] - 2024-06-25
- Tweaked `Responsive` and `ResponsiveLegacy` inner content positioning (use `innerContentAlign` to adjust).

## [1.0.5] - 2024-06-25
- Improved `OptionSelect` when `menu` type is selected and the value is `undefined`.
- Added a way to set breakpoints and names to `Responsive` and `ResponsivePreview` (via the `breakpointUiData` prop).
- Fixed `Responsive` labelling

## [1.0.4] - 2024-06-24
- Modularized style exports

  Change
  ```css
  @import '~@eightshift/ui-components/dist/assets/wp.css';
  ```
  to
  ```css
  @import '~@eightshift/ui-components/dist/assets/wp-font-enhancements.css';
  @import '~@eightshift/ui-components/dist/assets/wp-ui-enhancements.css';
  ```

## [1.0.3] - 2024-06-21
- Replaced `key` with `id` as unique identifier in `Repeater` and re-added the functionality that deletes the `id` from output.

## [1.0.2] - 2024-06-21
- Add key (ID) auto-fix to `Repeater` and removed the functionality that deletes the `key` from output.
- Added a `fixIds` utility function
- Improved `RepeaterItem` drag indicator contrast

## [1.0.1] - 2024-06-21
- Improved `Repeater` drag&drop behavior
- `Repeater` now allows adding a custom empty state view via the `emptyState` prop
- Added auto-ID-fix to `MultiSelect` and `AsyncMultiSelect`

## [1.0.0] - 2024-06-20
- Initial release

[9.0.3]: https://github.com/infinum/eightshift-ui-components/compare/9.0.2...9.0.3
[9.0.2]: https://github.com/infinum/eightshift-ui-components/compare/9.0.1...9.0.2
[9.0.1]: https://github.com/infinum/eightshift-ui-components/compare/9.0.0...9.0.1
[9.0.0]: https://github.com/infinum/eightshift-ui-components/compare/8.5.0...9.0.0

[8.5.0]: https://github.com/infinum/eightshift-ui-components/compare/8.4.1...8.5.0
[8.4.1]: https://github.com/infinum/eightshift-ui-components/compare/8.4.0...8.4.1
[8.4.0]: https://github.com/infinum/eightshift-ui-components/compare/8.3.0...8.4.0
[8.3.0]: https://github.com/infinum/eightshift-ui-components/compare/8.2.0...8.3.0
[8.2.0]: https://github.com/infinum/eightshift-ui-components/compare/8.1.0...8.2.0
[8.1.0]: https://github.com/infinum/eightshift-ui-components/compare/8.0.0...8.1.0
[8.0.0]: https://github.com/infinum/eightshift-ui-components/compare/7.3.0...8.0.0
[7.3.0]: https://github.com/infinum/eightshift-ui-components/compare/7.2.1...7.3.0
[7.2.1]: https://github.com/infinum/eightshift-ui-components/compare/7.2.0...7.2.1
[7.2.0]: https://github.com/infinum/eightshift-ui-components/compare/7.1.0...7.2.0
[7.1.0]: https://github.com/infinum/eightshift-ui-components/compare/7.0.0...7.1.0
[7.0.0]: https://github.com/infinum/eightshift-ui-components/compare/6.3.0...7.0.0
[6.3.0]: https://github.com/infinum/eightshift-ui-components/compare/6.2.0...6.3.0
[6.2.0]: https://github.com/infinum/eightshift-ui-components/compare/6.1.1...6.2.0
[6.1.1]: https://github.com/infinum/eightshift-ui-components/compare/6.1.0...6.1.1
[6.1.0]: https://github.com/infinum/eightshift-ui-components/compare/6.0.13...6.1.0
[6.0.13]: https://github.com/infinum/eightshift-ui-components/compare/6.0.12...6.0.13
[6.0.12]: https://github.com/infinum/eightshift-ui-components/compare/6.0.11...6.0.12
[6.0.11]: https://github.com/infinum/eightshift-ui-components/compare/6.0.10...6.0.11
[6.0.10]: https://github.com/infinum/eightshift-ui-components/compare/6.0.9...6.0.10
[6.0.9]: https://github.com/infinum/eightshift-ui-components/compare/6.0.8...6.0.9
[6.0.8]: https://github.com/infinum/eightshift-ui-components/compare/6.0.6...6.0.8
[6.0.6]: https://github.com/infinum/eightshift-ui-components/compare/6.0.5...6.0.6
[6.0.5]: https://github.com/infinum/eightshift-ui-components/compare/6.0.4...6.0.5
[6.0.4]: https://github.com/infinum/eightshift-ui-components/compare/6.0.3...6.0.4
[6.0.3]: https://github.com/infinum/eightshift-ui-components/compare/6.0.2...6.0.3
[6.0.2]: https://github.com/infinum/eightshift-ui-components/compare/6.0.1...6.0.2
[6.0.1]: https://github.com/infinum/eightshift-ui-components/compare/6.0.0...6.0.1
[6.0.0]: https://github.com/infinum/eightshift-ui-components/compare/5.6.1...6.0.0
[5.6.1]: https://github.com/infinum/eightshift-ui-components/compare/5.6.0...5.6.1
[5.6.0]: https://github.com/infinum/eightshift-ui-components/compare/5.5.0...5.6.0
[5.5.0]: https://github.com/infinum/eightshift-ui-components/compare/5.4.0...5.5.0
[5.4.0]: https://github.com/infinum/eightshift-ui-components/compare/5.3.3...5.4.0
[5.3.3]: https://github.com/infinum/eightshift-ui-components/compare/5.3.2...5.3.3
[5.3.2]: https://github.com/infinum/eightshift-ui-components/compare/5.3.1...5.3.2
[5.3.1]: https://github.com/infinum/eightshift-ui-components/compare/5.3.0...5.3.1
[5.3.0]: https://github.com/infinum/eightshift-ui-components/compare/5.2.1...5.3.0
[5.2.1]: https://github.com/infinum/eightshift-ui-components/compare/5.2.0...5.2.1
[5.2.0]: https://github.com/infinum/eightshift-ui-components/compare/5.1.4...5.2.0
[5.1.4]: https://github.com/infinum/eightshift-ui-components/compare/5.1.3...5.1.4
[5.1.3]: https://github.com/infinum/eightshift-ui-components/compare/5.1.2...5.1.3
[5.1.2]: https://github.com/infinum/eightshift-ui-components/compare/5.1.1...5.1.2
[5.1.1]: https://github.com/infinum/eightshift-ui-components/compare/5.1.0...5.1.1
[5.1.0]: https://github.com/infinum/eightshift-ui-components/compare/5.0.10...5.1.0
[5.0.10]: https://github.com/infinum/eightshift-ui-components/compare/5.0.9...5.0.10
[5.0.9]: https://github.com/infinum/eightshift-ui-components/compare/5.0.8...5.0.9
[5.0.8]: https://github.com/infinum/eightshift-ui-components/compare/5.0.7...5.0.8
[5.0.7]: https://github.com/infinum/eightshift-ui-components/compare/5.0.6...5.0.7
[5.0.6]: https://github.com/infinum/eightshift-ui-components/compare/5.0.5...5.0.6
[5.0.5]: https://github.com/infinum/eightshift-ui-components/compare/5.0.4...5.0.5
[5.0.4]: https://github.com/infinum/eightshift-ui-components/compare/5.0.3...5.0.4
[5.0.3]: https://github.com/infinum/eightshift-ui-components/compare/5.0.2...5.0.3
[5.0.2]: https://github.com/infinum/eightshift-ui-components/compare/5.0.1...5.0.2
[5.0.1]: https://github.com/infinum/eightshift-ui-components/compare/5.0.0...5.0.1
[5.0.0]: https://github.com/infinum/eightshift-ui-components/compare/3.0.1...5.0.0
[4.0.0]: https://github.com/infinum/eightshift-ui-components/compare/3.0.1...4.0.0
[3.0.1]: https://github.com/infinum/eightshift-ui-components/compare/3.0.0...3.0.1
[3.0.0]: https://github.com/infinum/eightshift-ui-components/compare/2.0.2...3.0.0
[2.0.2]: https://github.com/infinum/eightshift-ui-components/compare/2.0.1...2.0.2
[2.0.1]: https://github.com/infinum/eightshift-ui-components/compare/2.0.0...2.0.1
[2.0.0]: https://github.com/infinum/eightshift-ui-components/compare/1.9.1...2.0.0
[1.9.1]: https://github.com/infinum/eightshift-ui-components/compare/1.9.0...1.9.1
[1.9.0]: https://github.com/infinum/eightshift-ui-components/compare/1.8.0...1.9.0
[1.8.0]: https://github.com/infinum/eightshift-ui-components/compare/1.7.2...1.8.0
[1.7.2]: https://github.com/infinum/eightshift-ui-components/compare/1.7.1...1.7.2
[1.7.1]: https://github.com/infinum/eightshift-ui-components/compare/1.7.0...1.7.1
[1.7.0]: https://github.com/infinum/eightshift-ui-components/compare/1.6.1...1.7.0
[1.6.1]: https://github.com/infinum/eightshift-ui-components/compare/1.6.0...1.6.1
[1.6.0]: https://github.com/infinum/eightshift-ui-components/compare/1.5.1...1.6.0
[1.5.1]: https://github.com/infinum/eightshift-ui-components/compare/1.5.0...1.5.1
[1.5.0]: https://github.com/infinum/eightshift-ui-components/compare/1.4.7...1.5.0
[1.4.7]: https://github.com/infinum/eightshift-ui-components/compare/1.4.6...1.4.7
[1.4.6]: https://github.com/infinum/eightshift-ui-components/compare/1.4.5...1.4.6
[1.4.5]: https://github.com/infinum/eightshift-ui-components/compare/1.4.4...1.4.5
[1.4.4]: https://github.com/infinum/eightshift-ui-components/compare/1.4.3...1.4.4
[1.4.3]: https://github.com/infinum/eightshift-ui-components/compare/1.4.2...1.4.3
[1.4.2]: https://github.com/infinum/eightshift-ui-components/compare/1.4.1...1.4.2
[1.4.1]: https://github.com/infinum/eightshift-ui-components/compare/1.4.0...1.4.1
[1.4.0]: https://github.com/infinum/eightshift-ui-components/compare/1.3.2...1.4.0
[1.3.2]: https://github.com/infinum/eightshift-ui-components/compare/1.3.1...1.3.2
[1.3.1]: https://github.com/infinum/eightshift-ui-components/compare/1.3.0...1.3.1
[1.3.0]: https://github.com/infinum/eightshift-ui-components/compare/1.2.3...1.3.0
[1.2.3]: https://github.com/infinum/eightshift-ui-components/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/infinum/eightshift-ui-components/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/infinum/eightshift-ui-components/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/infinum/eightshift-ui-components/compare/1.1.4...1.2.0
[1.1.4]: https://github.com/infinum/eightshift-ui-components/compare/1.1.3...1.1.4
[1.1.3]: https://github.com/infinum/eightshift-ui-components/compare/1.1.2...1.1.3
[1.1.2]: https://github.com/infinum/eightshift-ui-components/compare/1.1.1...1.1.2
[1.1.1]: https://github.com/infinum/eightshift-ui-components/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/infinum/eightshift-ui-components/compare/1.0.6...1.1.0
[1.0.6]: https://github.com/infinum/eightshift-ui-components/compare/1.0.5...1.0.6
[1.0.5]: https://github.com/infinum/eightshift-ui-components/compare/1.0.4...1.0.5
[1.0.4]: https://github.com/infinum/eightshift-ui-components/compare/1.0.3...1.0.4
[1.0.3]: https://github.com/infinum/eightshift-ui-components/compare/1.0.2...1.0.3
[1.0.2]: https://github.com/infinum/eightshift-ui-components/compare/1.0.1...1.0.2
[1.0.1]: https://github.com/infinum/eightshift-ui-components/compare/1.0.0...1.0.1
[1.0.0]: https://github.com/infinum/eightshift-ui-components/compare/0.0.1...1.0.0
