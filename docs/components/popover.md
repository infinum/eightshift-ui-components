# Popover

Use `Popover.WithTrigger` when the popover should wire up its own trigger. It renders a default button, or you can pass a custom button via `trigger`.

```tsx
import { Popover } from '@eightshift/ui-components';

<Popover.WithTrigger triggerButtonLabel='Details'>More information</Popover.WithTrigger>;
```

Use `Popover` directly when you need to anchor it to a separate element via `triggerRef` or control it with `isOpen` and `onOpenChange`.

Pass `animateHeight` to `Popover` or `Popover.WithTrigger` to animate content height changes while open with a short spring. This is off by default and respects reduced-motion preferences.

Popover content scrolls vertically when it exceeds the space available in the viewport. To set a smaller maximum height in pixels, pass `popoverProps={{ maxHeight: 320 }}` to either variant.

`TriggeredPopover` was removed in v9. Import `Popover` and use `<Popover.WithTrigger>` with the same props. Direct `<Popover>` usage is unchanged.
