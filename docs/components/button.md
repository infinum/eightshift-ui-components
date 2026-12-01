# Button

Use `type='primary'` for the main action, `secondary` (the default) for supporting actions, `ghost` for low-emphasis actions, and `outline` for a ghost button with a visible border. Primary buttons use a tinted fill and rim; secondary buttons use neutral shades. Both have an inner highlight and soft inset shading along the bottom in light mode and along the top in dark mode. The corner radius does not change with interaction: default is 9px and large is 11px at a 16px root font size. Filled buttons keep their appearance on hover; pressing changes the fill and scales the button to 98% when motion is allowed. Ghost and outline buttons have a transparent fill at rest and use the same soft tinted fill on hover and press. They also scale to 98% on press when motion is allowed. The outline variant’s rim is neutral at rest and follows the active tint on hover, press, keyboard focus, and when `aria-pressed='true'`. Keyboard focus uses a separate offset outline.

Use an existing tint class to change the color without changing the variant. A tint does not convey state or intent on its own: use a clear action label for destructive buttons, and use `ToggleButton` for toggles or `aria-pressed` when managing a pressed state yourself.

```tsx
<Button type='primary'>Save</Button>
<Button type='outline' className='es-uic-theme-red'>Delete draft</Button>
<Button.Glass tone='dark'>Crop image</Button.Glass>
```

`Button.Glass` is a separate component for image overlays. All three tones use a frosted backdrop and translucent fills so the image remains visible. A soft top highlight and subtle rim define the edge without an outer shadow. Like standard buttons, glass buttons scale to 98% when pressed, unless disabled, pending, or reduced motion is enabled. Use neutral `tone='light'` over dark imagery, neutral `tone='dark'` (the default) over light imagery, or `tone='accent'` for a translucent overlay that follows the active tint. Add `es-uic-theme-red` for a destructive accent. Both components support sizes, icons, tooltips, disabled states, and pending states.

Filled `Button` and `ToggleButton` states share the same inset shading in the stylesheet. Joined corners are handled by `ButtonGroup`, so standalone buttons do not carry group styling classes. If you used the old `btn-group` variants or `es-button-group-h` / `es-button-group-v` classes, move those styles to your `ButtonGroup` wrapper. Buttons, input fields, their clear buttons, and slider thumbs share the `es:focus-highlight` utility for their keyboard focus outline.

Pending buttons keep their usual fill, text, and shadows. A moving gradient sits behind the label and icon. All variants keep their normal border. With reduced motion enabled, the gradient stays still.

Default buttons are 32px tall and large buttons are 36px tall. Icon-only buttons are square, and both sizes use 20px icons. If you previously used `size='small'`, omit `size` to use the 32px default.

## Migrating from older button types

| Old type | Replacement |
| --- | --- |
| `default` | `secondary`, or omit `type` |
| `simple` | `ghost` |
| `selected` | `primary` |
| `selectedSimple`, `selectedGhost`, `selectedOutline` | Choose `ghost` or `outline` for the inactive state and `primary` for stronger active emphasis |
| `danger`, `dangerSimple`, `dangerGhost`, `dangerOutline` | `primary`, `ghost`, `ghost`, or `outline`, respectively, with `className='es-uic-theme-red'` |
| `glass`, `glassDark` | `Button.Glass` with `tone='light'` or `tone='dark'`, respectively |
| `selectedGlass`, `dangerGlass` | `Button.Glass` with `tone='accent'`; add `es-uic-theme-red` for `dangerGlass` |

For an AI-assisted migration, use the [copyable migration prompt](../migrations/button.md).

## ToggleButton

`ToggleButton` uses the same four visual variants as `Button`, but defaults to `primary`. Both components share the same sizing, corner radii, icon sizing, and layout behavior. In the unselected state, each variant matches its Button counterpart. Selected `primary` and `secondary` share the same strong accent fill. Selected `ghost` and `outline` use the primary fill’s lightness and hue with 50% more OKLCH chroma, and both get a tinted inset rim: full opacity for `outline` and 15% opacity for `ghost`. Use `selected` and `onChange` to control selection.

When migrating, replace `type='default'` with `type='primary'` (or omit it) and replace `type='simple'` with `type='ghost'`.

`ButtonGroup` connects adjacent buttons by default (`type='segmented'`), with rounded corners only at the ends. Selected buttons sit above the shared seams, and keyboard focus remains visible above adjacent buttons. Use `type='split'` to keep buttons separate. Both layouts support horizontal and vertical keyboard navigation. Compare all four combinations under **Actions & feedback → ButtonGroup** in the Component Lab (`?tab=component-lab#lab-actions`).
