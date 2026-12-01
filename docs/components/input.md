# Input

| Variant | Use it for |
| --- | --- |
| `Input.Text` | Single-line text. Use `type='email'`, `'tel'`, `'password'`, or `'url'` when appropriate. |
| `Input.TextArea` | Multiline text, with textarea props such as `rows`. |
| `Input.Search` | Search text. A magnifying glass appears beside the placeholder while it’s visible. Pressing Escape clears the value via `onChange`. |
| `Input.Number` | Numeric input. Pass a number as `value` and receive a number through `onChange`. Use `hideStepper` to hide the increment and decrement buttons while keeping keyboard stepping. |
| `Input.Link` | Picking or entering a link, with optional suggestions in a dropdown with menu-style rows and 18×18px icons. The dropdown is capped at 320px. If nothing matches, it shows a compact `EmptyState` with `variant='primary'`, a 19px icon, a 12px title, and an 11px subtitle separated from the title by 1px. It uses `url` and emits a structured link value rather than a string. |

```tsx
import { Input } from '@eightshift/ui-components';

<Input.TextArea label='Notes' rows={4} value={notes} onChange={setNotes} />;
<Input.Search label='Search' value={query} onChange={setQuery} />;
```

Input fields share the `es:field-surface` utility for their inset shading and the `es:field-disabled` utility for their disabled appearance.

Filled, editable search and link inputs show a clear button that returns focus to the input after clearing.

Selected `Input.Link` suggestions use the same checkmark as menu items. The suggestions popover animates height changes with a short spring by default. Pass `animateHeight={false}` to turn it off. Reduced-motion preferences are respected.

## Migrating

In v9, import `Input` instead of `InputField`, `NumberPicker`, or `LinkInput`. Use `Input.TextArea` instead of `InputField type='multiline'`, `Input.Search` instead of `InputField type='search'`, and `Input.Text` for other `InputField` calls. Drop the `type` prop when switching to `Input.TextArea` or `Input.Search`. `Input.Number` and `Input.Link` otherwise keep the props of `NumberPicker` and `LinkInput`. Remove `flat` from all input variants; they now use a single inset style. For a plain URL string without suggestions, use `Input.Text type='url'`.
