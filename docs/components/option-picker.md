# OptionPicker

`OptionPicker.Radios` and `OptionPicker.Segmented` use a text `label` as the group’s accessible name. For a custom or missing label, pass `aria-label`.

`OptionPicker.Buttons` uses the secondary ToggleButton style by default. Override it with `itemProps.type`.

Use `OptionPicker` to choose one or more options. Use `Buttons`, `Radios`, or `Menu` for a single choice, or pick a dropdown variant:

| Choices | Local options | Remote options |
| --- | --- | --- |
| One | `OptionPicker.Select` | `OptionPicker.SelectAsync` |
| Multiple | `OptionPicker.MultiSelect` | `OptionPicker.MultiSelectAsync` |

Grouped Select dropdowns use the same accent-colored, 450-weight titles as `ControlGroup.Section`, with 8px of leading padding.

When `clearable` is enabled, clear the selection from the bottom of the dropdown: **Clear value** for single selects and **Clear all** for multi-selects. Both actions use a clear icon and neutral colors, with space above the footer divider. Long selected labels truncate in the trigger without covering the caret. Inline and stacked selects can shrink below their default 80px minimum width to fit narrow rows. Stacked selects still fill the available width.

All four Select dropdowns match their trigger width within a 220–320px range and show a compact `primary` EmptyState when there are no results. Dropdowns have a maximum height of 276px. While open, the dropdown animates height changes with a short spring unless `animateHeight={false}` or reduced motion is enabled. Async dropdowns reserve the same height for the loading spinner and the compact no-results message. Searchable dropdowns focus the search field when opened. Selected options use the same 18px checkmark as Menu items.

In multi-select menus, the highlight slides between options and **Clear all**. Multi-select triggers show comma-separated labels for up to three selections, then show only the count (for example, `4 items`). When two or more items are selected, use **Reorder** to open **Selected items**. The popover arrow points to the **Reorder** button. Drag a row by its always-visible handle, or hover over the row or focus it with the keyboard to reveal the three-dot menu at the other end and choose **Move up** or **Move down**. Reordering changes the selection order without fetching options again.

Use `OptionPicker.Checkboxes` when multiple choices should stay visible, such as notification preferences. Pass an array of selected values via `value` and enable `selectAll` to add a bulk checkbox. It shows a mixed state when only some enabled options are selected and leaves disabled options unchanged. Use `OptionPicker.Radios` for plain radio indicators or `OptionPicker.Segmented` for bordered radio cards. Both are horizontal by default; pass `vertical` for a stacked layout. Plain horizontal radios have a 16px gap between options. The radio examples (`?tab=radio`) and Component Lab show all four combinations. Cards without subtitles have a 42px minimum height and vertically centered content. Cards with subtitles have a 52px minimum height and top-aligned content. The selected card uses a muted theme tint on its background and a stronger tinted border.

Use `OptionPicker.Alignment` to pick a position from a built-in `3x3` or `2x2` grid. Click a dot, drag the thumb to snap between dots as you move, or use the arrow keys. The thumb animates to the latest selection without waiting for an earlier move to finish, and skips animation when reduced motion is enabled. It replaces `MatrixAlign` with the same props.

Use `OptionPicker.Point` when positions should not snap to the preset grid. Pass a `value` of `{ x, y }` and an `onChange` callback. Both coordinates are integers from 0 to 100, with `{ x: 0, y: 0 }` at the top-left. Click or drag anywhere on the plane, or edit the X and Y percentage fields with the keyboard. The fading dot grid is decorative; the point does not snap to the dots. The trigger tooltip shows the current X and Y percentages.

In v9, import `OptionPicker` instead of `MatrixAlign`, `Select`, `AsyncSelect`, `MultiSelect`, or `AsyncMultiSelect`. The dropdown replacements keep the same props.

Picker variants share the `value` and `onChange` prop names, but not the value type: buttons, radios, and menus emit one option value; dropdowns may emit an option object, a simple value, or multiple selections depending on the variant and configuration. Local pickers take `options` except `Alignment`, which has built-in positions. Async dropdowns fetch their options. They wait 200ms after typing before requesting search results and refresh unfiltered options when opened instead of caching results in the component. For `fetchUrl`, requests revalidate the browser cache by default; callers can override this with `fetchConfig.cache`. Custom `fetchFunction` callbacks control their own caching.

```tsx
import { OptionPicker } from '@eightshift/ui-components';

<OptionPicker.Menu
	label='Size'
	value={size}
	onChange={(value) => setSize(String(value))}
	options={[
		{ label: 'Small', value: 'small' },
		{ label: 'Large', value: 'large' },
	]}
/>;
```

Pass `action={<Button onPress={reset}>Reset</Button>}` to any standalone picker to render an independent action next to its label. It also works with `inline` and without a visible label. The existing `actions` prop still works; `action` takes precedence when both are provided. `Submenu` and `MenuItems` do not have an action slot.

In the demo, open **Component Lab** (`?tab=component-lab`) for `MenuItems` composition, checkbox bulk selection with a locked option, inline and stacked actions, and disabled, loading, and no-results dropdowns.

## Migrating from OptionSelect

| Removed `OptionSelect` `type` | Replacement |
| --- | --- |
| `toggleButtons` (the default) | `OptionPicker.Buttons` |
| `toggleButtonsSplit` | `OptionPicker.Buttons` with `design='split'` |
| `radios` | `OptionPicker.Radios` |
| `radiosSegmented` | `OptionPicker.Segmented` |
| `menu` | `OptionPicker.Menu` |
| `submenu` | `OptionPicker.Submenu` inside a menu |
| `standaloneMenuItems` | `OptionPicker.MenuItems` inside a menu |

Import `OptionPicker` instead of `OptionSelect` and remove the old `type` prop. The variants' `wrapperProps` and `itemProps` are specific to the underlying controls. Replace `OptionPicker.Radios design='segmented'` with `OptionPicker.Segmented`; `OptionPicker.Radios` no longer accepts `design`.
