# Input

| Variant | Use it for |
| --- | --- |
| `Input.Text` | Single-line text. Use `type='email'`, `'tel'`, `'password'`, or `'url'` when appropriate. |
| `Input.TextArea` | Multiline text, with textarea props such as `rows`. |
| `Input.Search` | Search text. A magnifying glass appears beside the placeholder while it’s visible. Pressing Escape clears the value via `onChange`. |
| `Input.Number` | Numeric input. Pass a number as `value` and receive a number through `onChange`. Use `hideStepper` to hide the increment and decrement buttons while keeping keyboard stepping. |
| `Input.Link` | Picking or entering a link, with optional suggestions in a dropdown with menu-style rows and 18×18px icons. If nothing matches, the dropdown shows a compact `EmptyState`. It uses `url` and emits a structured link value rather than a string. |

```tsx
import { Input } from '@eightshift/ui-components';

<Input.TextArea label='Notes' rows={4} value={notes} onChange={setNotes} />;
<Input.Search label='Search' value={query} onChange={setQuery} />;
```

Filled, editable search and link inputs show a clear button that returns focus to the input after clearing.

## Migrating

In v9, import `Input` instead of `InputField`, `NumberPicker`, or `LinkInput`. Use `Input.TextArea` instead of `InputField type='multiline'`, `Input.Search` instead of `InputField type='search'`, and `Input.Text` for other `InputField` calls. Drop the `type` prop when switching to `Input.TextArea` or `Input.Search`. `Input.Number` and `Input.Link` otherwise keep the props of `NumberPicker` and `LinkInput`. Remove `flat` from all input variants; they now use a single inset style. For a plain URL string without suggestions, use `Input.Text type='url'`.
