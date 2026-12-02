# Draggable

`Draggable` sorts arbitrary item content in a grid or a horizontal or vertical layout. Use `DraggableHandle` inside an item to provide a dedicated grip.

Items render without a wrapper by default. Attach the supplied `itemRef` to the item’s single DOM root. It becomes a direct child of the list container, so grid placement, flex sizing, and direct-child selectors can apply to it. Custom root components must forward that ref to a real DOM element.

```tsx
import { Draggable, DraggableHandle } from '@eightshift/ui-components';

<Draggable items={items} onChange={setItems}>
	{(item, { itemRef }) => (
		<div ref={itemRef}>
			<DraggableHandle />
			{item.title}
		</div>
	)}
</Draggable>;
```

Pass `itemWrapper` to keep the previous wrapper behavior, for example if the renderer returns a fragment or multiple siblings. The outer container still owns the layout and bounds the drag.
