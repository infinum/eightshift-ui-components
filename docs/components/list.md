# List

| Variant | Use it for | Removed export | Item component |
| --- | --- | --- | --- |
| `List` | Render, update, or remove items with your own markup and controls. | `ItemCollection` | Your own |
| `List.Editable` | Add, edit, duplicate, remove, and reorder items with expandable details. | `Repeater` | `RepeaterItem` |
| `List.Reorderable` | Reorder a custom list without the editable list's built-in add and expand controls. | `DraggableList` | `DraggableListItem` |

All three variants take `items` and report changes through `onChange`. In v9, import `List` and update your JSX to the corresponding variant. Props and item components are unchanged; keep importing `RepeaterItem`, `DraggableListItem`, and `DraggableListItemHandle` where needed.

The base `List` is headless: it does not render a `<ul>` or `<ol>`. Supply your own list container and item markup when you need list semantics.
