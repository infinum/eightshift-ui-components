# Input

| Variant | Use it for |
| --- | --- |
| `Input.Text` | Single-line text. Use `type='email'`, `'tel'`, `'password'`, or `'url'` when appropriate. |
| `Input.TextArea` | Multiline text, with textarea props such as `rows`. |
| `Input.Search` | Search text. Pressing Escape clears the value via `onChange`. |
| `Input.Number` | Numeric input. Pass a number as `value` and receive a number through `onChange`. |
| `Input.Link` | Picking or entering a link, with optional suggestions. It uses `url` and emits a structured link value rather than a string. |

```tsx
import { Input } from '@eightshift/ui-components';

<Input.TextArea label='Notes' rows={4} value={notes} onChange={setNotes} />;
<Input.Search label='Search' value={query} onChange={setQuery} />;
```

## Migrating

In v9, import `Input` instead of `InputField`, `NumberPicker`, or `LinkInput`. Use `Input.TextArea` instead of `InputField type='multiline'`, `Input.Search` instead of `InputField type='search'`, and `Input.Text` for other `InputField` calls. Drop the `type` prop when switching to `Input.TextArea` or `Input.Search`. `Input.Number` and `Input.Link` keep the props of `NumberPicker` and `LinkInput`. For a plain URL string without suggestions, use `Input.Text type='url'`.
