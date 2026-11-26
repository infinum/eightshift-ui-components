# FilePickerShell

`FilePickerShell` displays a selected file and its actions. It does not open a picker or upload files itself.

- `FilePickerShell.File` shows the URL as truncated text with an optional `icon` override. Pass React nodes as children for actions such as Replace and Remove.
- `FilePickerShell.Image` previews an image using `SmartImage`. Pass React nodes or a render function as children to use `dominantColors`, `isDark`, `isTransparent`, or `hasError` when rendering actions. It does not preview audio or video.

Both variants accept `url`, `className`, `noUrlContent`, and `hidden`. If `url` is missing, only `noUrlContent` is rendered, if provided.

```tsx
import { Button, FilePickerShell } from '@eightshift/ui-components';

<FilePickerShell.File url={fileUrl} noUrlContent={<Button onPress={pickFile}>Upload</Button>}>
	<Button onPress={pickFile}>Replace</Button>
</FilePickerShell.File>;

<FilePickerShell.Image url={imageUrl}>
	{({ isDark }) => <Button type={isDark ? 'glass' : 'glassDark'} onPress={pickImage}>Replace</Button>}
</FilePickerShell.Image>;
```

In v9, `FilePickerShell` is no longer callable. Keep the `FilePickerShell` import, but use `.File` in place of the old default or `type='file'`, and `.Image` in place of `type='image'`. Remove the `type` prop.
