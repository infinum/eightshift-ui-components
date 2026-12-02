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

`Input.Link` and `Input.Text type='url'` dim a matching current origin by 30% while unfocused. Pass `fadeCurrentOrigin={false}` to opt out. Inline URL fields hide a matching origin until hover or focus. An accent-colored horizontal ellipsis (`⋯`) marks the hidden origin. On hover, the origin animates into view at 70% opacity; on focus it appears at full opacity. Set `hideCurrentOrigin={true}` to enable this in stacked fields, or `hideCurrentOrigin={false}` to keep the fade in inline fields. `fadeCurrentOrigin={false}` disables both treatments. Editing and the underlying value are unchanged. In the demo’s Component Lab, see **URL inputs · Current-origin display** to compare hidden, dimmed, and unstyled origins in both layouts.

Selected `Input.Link` suggestions use the same checkmark as menu items. The suggestions popover animates height changes with a short spring by default. Pass `animateHeight={false}` to turn it off. Reduced-motion preferences are respected.

## Date and time

- `Input.DateField` edits a date with keyboard-editable segments. `Input.TimeField` does the same for time, with optional `hourCycle` and `granularity` settings.
- `Input.DatePicker` adds a calendar popover. `Input.DateRangePicker` edits and selects a `{ start, end }` range in one control.

Date fields and both pickers show two-digit months and days by default, while preserving locale-specific date order and digits. Pass `shouldForceLeadingZeros={false}` to use the locale’s default padding. `Input.TimeField` is unchanged.

Both calendar popovers show an arrow pointing to the calendar button and animate height changes between months with different week counts. The height change is instant when reduced motion is enabled.

The focus highlight on editable date and time segments fades in and out unless reduced motion is enabled. When the calendar button has keyboard focus, only the button shows a focus ring.

These controls use the same BaseControl layout as other inputs: `label`, `icon`, `subtitle`, `action`/`actions`, `help`, and `inline` are supported, along with `size`, `disabled`, and `readOnly`. Use `isRequired`, `isInvalid`, and `errorMessage` for validation. If you omit the visible label, supply an `aria-label`.

For `value` and `defaultValue`, use date/time objects from [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date), not strings or native `Date` objects. For calendar controls, you can also pass `minValue`, `maxValue`, and `isDateUnavailable`.

```tsx
import { parseDate, parseTime } from '@internationalized/date';
import { Input } from '@eightshift/ui-components';

<Input.DatePicker label='Publish date' defaultValue={parseDate('2026-12-01')} />;
<Input.TimeField label='Publish time' defaultValue={parseTime('09:30')} hourCycle={24} />;
```

## Migrating

In v9, import `Input` instead of `InputField`, `NumberPicker`, or `LinkInput`. Use `Input.TextArea` instead of `InputField type='multiline'`, `Input.Search` instead of `InputField type='search'`, and `Input.Text` for other `InputField` calls. Drop the `type` prop when switching to `Input.TextArea` or `Input.Search`. `Input.Number` and `Input.Link` otherwise keep the props of `NumberPicker` and `LinkInput`. Remove `flat` from all input variants; they now use a single inset style. For a plain URL string without suggestions, use `Input.Text type='url'`.

In WordPress admin and the block editor, Eightshift text fields keep their own focus styling. Tabbing into a field shows the keyboard focus outline; clicking into it and typing does not add a ring.
