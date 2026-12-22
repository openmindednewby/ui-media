import React, { useCallback, useRef } from 'react';

import { StyleSheet, View } from 'react-native';

import { CompactDropZone } from './CompactDropZone';
import { DropError } from './DropError';
import { DropZone } from './DropZone';
import { FieldDropZone } from './FieldDropZone';
import { isAcceptedFile } from './fileAccept';
import { FileDropLayout } from './FileDropLayout';
import { FilePreview } from './FilePreview';
import { HiddenFileInput } from './HiddenFileInput';
import { MultiFileDropArea } from './MultiFileDropArea';
import type { MultiFileDropAreaProps } from './MultiFileDropArea';
import { offerClipboardText } from './offerClipboardText';
import { readClipboardFile } from './readClipboardFile';
import type { FileDropLabels } from './types';
import { useCanPasteFiles } from './useCanPasteFiles';
import { useFileDrop } from './useFileDrop';
import { useFocusChoose } from './useFocusChoose';
import { pickWebFile } from '../pickWebFile/pickWebFile';

const GAP = 12;
const ZONES = { [FileDropLayout.Full]: DropZone, [FileDropLayout.Compact]: CompactDropZone, [FileDropLayout.Field]: FieldDropZone };

const styles = StyleSheet.create({ root: { gap: GAP, width: '100%' } });

export interface FileDropAreaProps {
  labels: FileDropLabels;
  accept: readonly string[];
  file: File | null;
  onFile: (file: File) => void;
  onReject: (file: File) => void;
  onRemove: () => void;
  onPasteEmpty?: () => void;
  onPasteText?: (text: string) => void;
  error?: string;
  autoFocusChoose?: boolean;
  layout?: FileDropLayout;
  testID: string;
}

/** Takes one file by drop, paste (Ctrl+V or the Paste button) or pick; previews it; rejects files outside `accept`; pasted text goes to `onPasteText`. `autoFocusChoose` focuses Choose on mount (web); `layout` Compact is one ~56 px strip, Field a form-field-sized target. */
const SingleFileDropArea = ({ labels, accept, file, onFile, onReject, onRemove, onPasteEmpty, onPasteText, error, autoFocusChoose = false, layout = FileDropLayout.Full, testID }: FileDropAreaProps): React.ReactElement => {
  const host = useRef<View>(null);
  const Zone = ZONES[layout];

  const offer = useCallback((next: File): void => {
    if (isAcceptedFile(next, accept)) onFile(next);
    else onReject(next);
  }, [accept, onFile, onReject]);

  useFocusChoose(host, testID, autoFocusChoose);
  const dragging = useFileDrop(host, offer, onPasteText);
  const canPaste = useCanPasteFiles();

  const choose = useCallback((): void => {
    void pickWebFile(accept.join(',')).then((picked) => {
      if (picked !== null) offer(picked);
    });
  }, [accept, offer]);

  const paste = useCallback((): void => {
    void readClipboardFile().then((pasted) => {
      if (pasted !== null) {
        offer(pasted);
        return undefined;
      }
      return offerClipboardText(onPasteText, onPasteEmpty);
    });
  }, [offer, onPasteEmpty, onPasteText]);

  return (
    <View ref={host} style={styles.root} testID={testID}>
      <DropError error={error} testID={`${testID}-error`} />
      {file === null ? (
        <Zone dragging={dragging} labels={labels} testID={`${testID}-zone`} onChoose={choose} onPaste={canPaste ? paste : undefined} />
      ) : (
        <FilePreview file={file} labels={labels} testID={`${testID}-preview`} onRemove={onRemove} />
      )}
      <HiddenFileInput accept={accept} testID={`${testID}-file`} onFiles={([first]) => { if (first !== undefined) offer(first); }} />
    </View>
  );
};

/** One file at a time by default; with `multiple`, every dropped, pasted or chosen file goes to `onFiles` (see MultiFileDropArea). */
export const FileDropArea = (props: (FileDropAreaProps & { multiple?: false }) | MultiFileDropAreaProps): React.ReactElement =>
  props.multiple === true ? <MultiFileDropArea {...props} /> : <SingleFileDropArea {...props} />;

export default FileDropArea;
