import { DraggableList } from '../draggable-list/draggable-list';
import { ItemCollection } from '../item-collection/item-collection';
import { Repeater } from '../repeater/repeater';

export const List = Object.assign(ItemCollection, {
	Editable: Repeater,
	Reorderable: DraggableList,
});
