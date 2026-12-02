# FilePickerShell

`FilePickerShell` displays a selected file and its actions. It does not open a picker or upload files itself. File and image previews use subtle inset shading without an outer shadow or a `flat` option. The file variant uses a lightened neutral background in both selected and empty states. Action buttons keep their own corners and have an 8px gap rather than being styled as a segmented group.

- `FilePickerShell.File` shows the URL as truncated 12px monospace text on an inset-shaded surface beside a file icon (overridable with `icon`). Pass React nodes as children for actions such as Replace and Remove.
- `FilePickerShell.Image` previews an image using `SmartImage`. Pass React nodes or a render function as children to use `dominantColors`, `isDark`, `isTransparent`, `hasAnalysed`, or `hasError` when rendering actions. If the image fails to load, the shell shows an error message, keeps the actions visible, and reports `hasError: true` and `hasAnalysed: false`. It does not preview audio or video.

Both variants accept `url`, `className`, `noUrlContent`, and `hidden`. When `url` is missing, `FilePickerShell.File` wraps `noUrlContent` in the same frame used for a selected file, keeping the preview space above the actions and showing a centered, muted file icon on a rounded backplate. `FilePickerShell.Image` uses the same frame and places `noUrlContent` along the bottom of a 3:2 area, below a muted decorative image icon, matching the default image preview size. If neither `url` nor `noUrlContent` is provided, nothing is rendered.

```tsx
import { Button, FilePickerShell } from '@eightshift/ui-components';

<FilePickerShell.File url={fileUrl} noUrlContent={<Button size='large' onPress={pickFile}>Upload</Button>}>
	<Button size='large' onPress={pickFile}>Replace</Button>
</FilePickerShell.File>;

<FilePickerShell.Image url={imageUrl}>
	{({ isDark }) => <Button.Glass size='large' tone={isDark ? 'light' : 'dark'} onPress={pickImage}>Replace</Button.Glass>}
</FilePickerShell.Image>;
```

In v9, `FilePickerShell` is no longer callable. Keep the `FilePickerShell` import, but use `.File` in place of the old default or `type='file'`, and `.Image` in place of `type='image'`. Remove the `type` prop.
