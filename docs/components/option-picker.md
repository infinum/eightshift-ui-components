# OptionPicker

Use `OptionPicker` to choose one or more options. Use `Buttons`, `Radios`, or `Menu` for a single choice, or pick a dropdown variant:

| Choices | Local options | Remote options |
| --- | --- | --- |
| One | `OptionPicker.Select` | `OptionPicker.SelectAsync` |
| Multiple | `OptionPicker.MultiSelect` | `OptionPicker.MultiSelectAsync` |

Multi-select triggers show comma-separated labels for up to three selections, then show only the count (for example, `4 items`). When two or more items are selected, use **Reorder** to open **Selected items**. Drag a row by its always-visible handle, or hover over the row or focus it with the keyboard to reveal the three-dot menu at the other end and choose **Move up** or **Move down**. Reordering changes the selection order without fetching options again.

Use `OptionPicker.Checkboxes` when multiple choices should stay visible, such as notification preferences. Pass an array of selected values via `value` and enable `selectAll` to add a bulk checkbox. It shows a mixed state when only some enabled options are selected and leaves disabled options unchanged. Use `OptionPicker.Radios` for plain radio indicators or `OptionPicker.Segmented` for bordered radio cards. Both are horizontal by default; pass `vertical` for a stacked layout. Plain horizontal radios have a 16px gap between options. The radio examples (`?tab=radio`) and Component Lab show all four combinations. Each card can show a label and subtitle; the selected card uses a muted theme tint on its background and a stronger tinted border.

Use `OptionPicker.Alignment` to pick a position from a built-in `3x3` or `2x2` grid. It replaces `MatrixAlign` with the same props.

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
