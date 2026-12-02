import { createContext, type Dispatch, type SetStateAction } from 'react';
import type { ListItemControls } from '../list/reorderable-grid';

export type RepeaterOpenItems = Record<string, boolean>;

export type RepeaterContextValue = {
	controls: ListItemControls;
	deleteItem: () => void;
	duplicateItem: () => void;
	isDragged?: boolean;
	canDelete: boolean;
	canAdd: boolean;
	allOpen: boolean;
	setOpenItems: Dispatch<SetStateAction<RepeaterOpenItems>>;
	isItemOpen: boolean;
	id: string;
	noDuplicateButton?: boolean;
};

export const RepeaterContext = createContext<RepeaterContextValue | null>(null);
