# List

| Variant | Use it for | Removed export | Item component |
| --- | --- | --- | --- |
| `List` | Render, update, or remove items with your own markup and controls. | `ItemCollection` | Your own |
| `List.Editable` | Add, edit, duplicate, remove, and reorder items with expandable details. | `Repeater` | `RepeaterItem` |
| `List.Reorderable` | Reorder a custom list without the editable list's built-in add and expand controls. | `DraggableList` | `DraggableListItem` |

All three variants take `items` and report changes through `onChange`. In v9, import `List` and update your JSX to the corresponding variant. Props and item components are unchanged; keep importing `RepeaterItem`, `DraggableListItem`, and `DraggableListItemHandle` where needed.

The base `List` is headless: it does not render a `<ul>` or `<ol>`. Supply your own list container and item markup when you need list semantics.

## Reordering and removing items

`List.Editable` and `List.Reorderable` provide drag handles and insertion indicators. Pointer dragging shows a compact label instead of a copy of the whole row. In both variants, mouse dragging opens a placeholder the same height as the dragged item at the drop target and hides the original row while that placeholder is visible. With the keyboard, focus a row’s Reorder button and press Enter to start dragging. Use the arrow keys to choose an insertion point, Enter to drop, or Escape to cancel. Reordering uses a spring animation, and duplicating an item gives the new copy a short entrance animation. Both respect reduced-motion preferences.

`List.Editable` and `List.Reorderable` show a subtle 1px divider between items by default, with 2px of space on each side. Expanded `List.Editable` rows do not add a separate divider below their content. Pass `dividers={false}` to `List.Reorderable` to hide the lines and leave a 2px gap between rows.

`List.Editable` uses a circular 26px expand button centered in a 32px slot, matching `Disclosure`. Header and row actions use the same 4px gap. It uses primary buttons for its built-in **Add item** actions. Use `addButton` to supply a custom button.

Use the item menu’s **Remove** action in `List.Editable`. Dragging only reorders items, so `noDragToRemove` is deprecated and has no effect. `DraggableListItemHandle` is no longer needed for `List.Reorderable`; the list renders its own handles.

Use **Move up** or **Move down** in a row’s menu to reorder without dragging. In `List.Reorderable`, open **Reorder options** next to the handle; in `List.Editable`, use the item’s **More options** menu. In both lists, the row’s menu button fades in when the row is hovered or contains keyboard focus. It stays visible while the menu is open or on touch devices. Use Tab to move between controls inside a row. Typing in a row field does not run list type-ahead. Interactive controls inside a row don’t start a list drag. For custom widgets that aren’t recognized as interactive, add `data-no-row-drag` to their wrapper.

For `List.Reorderable` rows that return a `DraggableListItem` directly, the drag preview and accessible row name use `textValue`, then `label`, and fall back to **Item N** when neither is set.

Built-in `DraggableListItem` rows keep their controls on the same row by default. Long labels can break within the available space. Set `allowWrap` on an individual `DraggableListItem` to let its controls flow onto another line. Custom row renderers still manage their own layout.

## Custom row controls

`RepeaterItem` puts the drag handle in its header. Open items cannot be dragged or moved from their menu, and their drag handle is hidden until they close. You can also start a pointer drag from the icon, label, or subtitle of a collapsed item. It stays keyboard-focusable but is only visible when the row is hovered, contains focus, or is being dragged. In selection mode, the checkbox replaces the item icon and the drag handle is hidden. If you render your own item instead of using `RepeaterItem`, place the `dragHandle` and `selectionCheckbox` supplied as the render callback’s second argument in your markup. Do not render these again inside `RepeaterItem`.

`List.Reorderable` rows have no surface at rest and are highlighted while dragging. Remove `itemVariant` from existing calls. To add a custom row surface, use `itemClassName`.

When a `List.Reorderable` row returns a `DraggableListItem` directly, the drag handle and overflow menu appear after the label and before its children (for example, a trailing switch). For other row layouts, the controls go after the row content by default. To place them yourself, render the supplied `dragHandle` once in the row JSX; the list skips its default placement. If another component renders the handle internally or takes it through a prop other than `children`, set `itemControlsPlacement='custom'` to prevent duplicates. You can also use `'leading'` or `'trailing'` to place the controls outside the row content.

## Custom row menu actions

Pass `itemMenuOptions` to `List.Reorderable` to add `MenuItem` elements to each row’s overflow menu. The callback receives the same item data and helpers as the row renderer, including `deleteItem`. The grip has a dedicated slot before the overflow button, so revealing it doesn’t shift the row. It stays visible on touch devices. Custom actions appear after **Move up** and **Move down**, and remain available when only one item is left.

## Batch removal

Pass `allowBatchSelection` to `List.Editable` to add **Select items** to the list’s **More options** (…) menu. In selection mode, use row checkboxes or **Select all**. Dragging is paused until you choose **Done selecting** from the same menu. **Remove selected** updates the list once and calls `onAfterItemRemove` for each removed item. It’s disabled if the removal would leave fewer than `minItems` rows.
