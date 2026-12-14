# Popover

Menus and popovers slide 4px away from the trigger as they fade in and back toward it as they fade out. A single highlight slides between rows in menus, selects and URL suggestions with a 120ms spring transition and adjusts to their height without animating the text or icons. Both effects respect reduced motion.

Use `Popover.WithTrigger` when the popover should wire up its own trigger. It renders a default button, or you can pass a custom button via `trigger`. The default button’s tooltip is hidden while the popover is open. This also applies to the built-in `PromptPopover` trigger.

```tsx
import { Popover } from '@eightshift/ui-components';

<Popover.WithTrigger triggerButtonLabel='Details'>More information</Popover.WithTrigger>;
```

Use `Popover` directly when you need to anchor it to a separate element via `triggerRef` or control it with `isOpen` and `onOpenChange`.

Pass `animateHeight` to `Popover` or `Popover.WithTrigger` to animate content height changes while open with a short spring. This is off by default and respects reduced-motion preferences.

Both variants also accept a render function as children. Use its `close` callback to dismiss the popover from a custom action, with or without `animateHeight`.

```tsx
<Popover.WithTrigger triggerButtonLabel='Details'>
	{({ close }) => <button onClick={close}>Done</button>}
</Popover.WithTrigger>;
```

Popover content scrolls vertically when it exceeds the space available in the viewport. To set a smaller maximum height in pixels, pass `popoverProps={{ maxHeight: 320 }}` to either variant.

`TriggeredPopover` was removed in v9. Import `Popover` and use `<Popover.WithTrigger>` with the same props. Direct `<Popover>` usage is unchanged.
