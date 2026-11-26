# Popover

Use `Popover.WithTrigger` when the popover should wire up its own trigger. It renders a default button, or you can pass a custom button via `trigger`.

```tsx
import { Popover } from '@eightshift/ui-components';

<Popover.WithTrigger triggerButtonLabel='Details'>More information</Popover.WithTrigger>;
```

Use `Popover` directly when you need to anchor it to a separate element via `triggerRef` or control it with `isOpen` and `onOpenChange`.

`TriggeredPopover` still works as an alias of `Popover.WithTrigger`, with the same props and behavior.
