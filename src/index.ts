/**
 * @dloizides/ui-media — themable RN-web media controls.
 *
 * Theme comes from the host's `FeedbackUiProvider` (@dloizides/ui-feedback),
 * buttons from @dloizides/ui-buttons. No strings of its own: every label is a prop.
 * The framing maths is also published framework-free at `@dloizides/ui-media/framing`.
 */
export * from './framing';

export { ImagePickerButton, resolvePickerView } from './ImagePickerButton/ImagePickerButton';
export type { ImagePickerButtonProps, ImagePickerLabels, PickerView } from './ImagePickerButton/ImagePickerButton';
export { ImagePickerStatus } from './ImagePickerButton/ImagePickerStatus';
export { showsSideAction } from './ImagePickerButton/showsSideAction';
export type { ImagePickerSideAction } from './ImagePickerButton/showsSideAction';
export { useImageUpload, pickWebImage, DEFAULT_IMAGE_ACCEPT } from './ImagePickerButton/useImageUpload';
export { pickWebFile } from './pickWebFile/pickWebFile';
export type { UseImageUploadOptions, ImageUploadState } from './ImagePickerButton/useImageUpload';

export { PhotoFramingEditor } from './PhotoFramingEditor/PhotoFramingEditor';
export { PhotoAnchor, resolvePhotoAnchor } from './PhotoFramingEditor/PhotoAnchor';
export type { PhotoAnchorLayout } from './PhotoFramingEditor/PhotoAnchor';
export { AnchoredPhoto } from './AnchoredPhoto/AnchoredPhoto';
export type { AnchoredPhotoProps } from './AnchoredPhoto/AnchoredPhoto';
export { useImageAspectRatio } from './AnchoredPhoto/useImageAspectRatio';
export { resolveAnchoredPhotoLayout } from './AnchoredPhoto/resolveAnchoredPhotoLayout';
export type { AnchoredPhotoLayout } from './AnchoredPhoto/resolveAnchoredPhotoLayout';
export type {
  PhotoFramingEditorProps,
  PhotoFramingLabels,
  PhotoFramingPreviewArgs,
  FramingActionLabel,
} from './PhotoFramingEditor/types';

export { FileDropArea } from './FileDropArea/FileDropArea';
export type { FileDropAreaProps } from './FileDropArea/FileDropArea';
export type { MultiFileDropAreaProps } from './FileDropArea/MultiFileDropArea';
export type { FileDropLabels, MultiFileDropLabels } from './FileDropArea/types';
export { FileDropLayout } from './FileDropArea/FileDropLayout';
export { FilePreview } from './FileDropArea/FilePreview';
export type { FilePreviewProps } from './FileDropArea/FilePreview';
export { FilePreviewKind } from './FileDropArea/FilePreviewKind';
export { isAcceptedFile, firstFile, previewKindOf } from './FileDropArea/fileAccept';
export type { FileLike } from './FileDropArea/fileAccept';
export { pastedText } from './FileDropArea/pastedText';
export { readClipboardFile } from './FileDropArea/readClipboardFile';
export { readClipboardText } from './FileDropArea/readClipboardText';
export { useFileDrop } from './FileDropArea/useFileDrop';
export { canReadClipboardFiles } from './FileDropArea/canReadClipboardFiles';
export type { ClipboardEnv } from './FileDropArea/canReadClipboardFiles';
export { useCanPasteFiles } from './FileDropArea/useCanPasteFiles';

export { AssetTile } from './AssetTile/AssetTile';
export type { AssetTileProps, AssetTileLabels } from './AssetTile/AssetTile';
export { AssetTileStatus } from './AssetTile/AssetTileStatus';
export { resolveAssetTileView } from './AssetTile/resolveAssetTileView';
export type { AssetTileView } from './AssetTile/resolveAssetTileView';

export { PostFrame } from './PostFrame/PostFrame';
export type { PostFrameProps, PostFrameLabels } from './PostFrame/PostFrame';
export { PostCaption } from './PostFrame/PostCaption';
export type { PostCaptionProps } from './PostFrame/PostCaption';
export { resolvePostFrameView } from './PostFrame/resolvePostFrameView';
export type { PostFrameView } from './PostFrame/resolvePostFrameView';
export { PhoneFrame } from './PhoneFrame/PhoneFrame';
export type { PhoneFrameProps } from './PhoneFrame/PhoneFrame';
export { PHONE_FRAME_MIN_WIDTH, PHONE_FRAME_WIDTH, resolvePhoneFrameSize } from './PhoneFrame/resolvePhoneFrameSize';
export type { PhoneFrameSize } from './PhoneFrame/resolvePhoneFrameSize';
export { PhoneFrameShowcase } from './showcase/PhoneFrame.showcase';
export type { PhoneFrameShowcaseProps } from './showcase/PhoneFrame.showcase';
