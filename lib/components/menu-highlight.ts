export function highlightFocusedOption(marker: HTMLElement | null) {
	const row = marker?.closest('[role="option"]');
	if (row) moveMenuHighlight(row);
}

export function moveMenuHighlight(row: Element) {
	const menu = row.closest<HTMLElement>('.es\\:multi-select-track') ?? row.closest<HTMLElement>('[role="menu"], [role="listbox"]');
	if (!menu) return;
	const bounds = row.getBoundingClientRect();
	menu.style.setProperty('--menu-y', `${bounds.top - menu.getBoundingClientRect().top + menu.scrollTop}px`);
	menu.style.setProperty('--menu-height', `${bounds.height}px`);
	menu.style.setProperty('--menu-color', getComputedStyle(row).getPropertyValue('--es-uic-menu-item-highlight'));
	menu.style.setProperty('--menu-indicator', "''");
}
