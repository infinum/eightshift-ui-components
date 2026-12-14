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
	const rows = [];
	for (const [index, item] of items.entries()) {
		const previous = snapshot.rows[index];
		const row = matched[index];
		if (row) {
			rows.push(row);
		} else if (items.length === snapshot.rows.length && previous && available.delete(previous)) {
			rows.push({ id: previous.id, item });
		} else {
			rows.push({ id: String(nextId++), item });
		}
	}
	setSnapshot({ items, rows, nextId });
	return rows;
};
