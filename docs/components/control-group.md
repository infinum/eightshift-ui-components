# ControlGroup

Use `ControlGroup.Section` to group related full-width controls without a card surface. Its visible `label` names the group and uses the theme’s accent text color, a font weight of 450, and no background. The group uses a `div`, so disable individual controls rather than the section itself. Items stack vertically with 10px gaps and no row dividers. Adjacent sections get 16px of extra separation, including when stacked inside a panel.

```tsx
<ControlGroup.Section label='Event display settings'>
  <Toggle label='Show event dates' checked={showDates} onChange={setShowDates} />
  <Toggle label='Show event locations' checked={showLocations} onChange={setShowLocations} />
</ControlGroup.Section>
```

Place unsurfaced controls directly inside the section. `ControlGroup.Item` defaults to the `secondary` surface. In the demo gallery, see **Stacks & containers** for a panel with selects, a number field, a toggle, checkboxes, and text inputs with label icons across four sections. Continue using `ControlGroup` for horizontal or surfaced groups.
