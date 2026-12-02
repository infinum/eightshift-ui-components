import { useState } from 'react';

export const useReorderableRows = <Item extends object>(items: readonly Item[]) => {
	const [snapshot, setSnapshot] = useState(() => ({ items, rows: items.map((item, index) => ({ id: String(index), item })), nextId: items.length }));
	if (snapshot.items === items) {
		return snapshot.rows;
	}

	const available = new Set(snapshot.rows);
	const matched = items.map((item) => {
		const row = snapshot.rows.find((candidate) => candidate.item === item && available.has(candidate));
		if (row) {
			available.delete(row);
		}
		return row;
	});
	let nextId = snapshot.nextId;
	const rows = items.map((item, index) => {
		const previous = snapshot.rows[index];
		const row = matched[index];
		if (row) {
			return row;
		}
		if (items.length === snapshot.rows.length && previous && available.delete(previous)) {
			return { id: previous.id, item };
		}
		return { id: String(nextId++), item };
	});
	setSnapshot({ items, rows, nextId });
	return rows;
};
