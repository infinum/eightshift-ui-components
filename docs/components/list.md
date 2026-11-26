# List

| Variant | Use it for | Existing export | Item component |
| --- | --- | --- | --- |
| `List` | Render, update, or remove items with your own markup and controls. | `ItemCollection` | Your own |
| `List.Editable` | Add, edit, duplicate, remove, and reorder items with expandable details. | `Repeater` | `RepeaterItem` |
| `List.Reorderable` | Reorder a custom list without the editable list's built-in add and expand controls. | `DraggableList` | `DraggableListItem` |

All three variants take `items` and report changes through `onChange`. They're direct aliases: switch to the `List` import and update the list's JSX tags. Props, item components, and the existing standalone exports are unchanged.

The base `List` is headless: it does not render a `<ul>` or `<ol>`. Supply your own list container and item markup when you need list semantics.
