import React, { useCallback, useEffect, useRef } from 'react';

import { StyleSheet, View } from 'react-native';

import { DropError } from './DropError';
import { splitByAccept } from './fileAccept';
import { FileDropLayout } from './FileDropLayout';
import { HiddenFileInput } from './HiddenFileInput';
import { MultiDropZone } from './MultiDropZone';
import { offerClipboardText } from './offerClipboardText';
import { readClipboardFiles } from './readClipboardFile';
import type { MultiFileDropLabels } from './types';
import { useCanPasteFiles } from './useCanPasteFiles';
import { useFilesDrop } from './useFilesDrop';
import { useFocusChoose } from './useFocusChoose';
import { useKeepFocus } from './useKeepFocus';
import { pickWebFiles } from '../pickWebFile/pickWebFile';

const GAP = 12;

const styles = StyleSheet.create({ root: { gap: GAP, width: '100%' } });

export interface MultiFileDropAreaProps {
  multiple: true;
  labels: MultiFileDropLabels;
  accept: readonly string[];
  onFiles: (files: File[]) => void;
  onReject: (files: File[]) => void;
  busy?: boolean;
  onPasteEmpty?: () => void;
  onPasteText?: (text: string) => void;
  error?: string;
  autoFocusChoose?: boolean;
  layout?: FileDropLayout;
  testID: string;
}

/** Takes any number of files per drop, paste or pick: accepted ones go to `onFiles` in order, then refused ones to `onReject`. While `busy` nothing is taken and `labels.busy` is shown and read out. */
export const MultiFileDropArea = ({ labels, accept, onFiles, onReject, busy = false, onPasteEmpty, onPasteText, error, autoFocusChoose = false, layout = FileDropLayout.Full, testID }: MultiFileDropAreaProps): React.ReactElement => {
  const host = useRef<View>(null);
  const isBusy = useRef(busy);

  useEffect(() => {
    isBusy.current = busy;
  }, [busy]);

  const offer = useCallback((files: File[]): void => {
    if (isBusy.current) return;
    const { accepted, refused } = splitByAccept(files, accept);
    if (accepted.length > 0) onFiles(accepted);
    if (refused.length > 0) onReject(refused);
  }, [accept, onFiles, onReject]);

  useKeepFocus(host, busy);
  useFocusChoose(host, testID, autoFocusChoose);
  const dragging = useFilesDrop(host, { offer, offerText: onPasteText, busy });
  const canPaste = useCanPasteFiles();

  const choose = (): void => {
    void pickWebFiles(accept.join(',')).then(offer);
  };

  const paste = (): void => {
    void readClipboardFiles().then((files) => {
      if (files.length === 0) return offerClipboardText(onPasteText, onPasteEmpty);
      offer(files);
      return undefined;
    });
  };

  return (
    <View ref={host} style={styles.root} testID={testID}>
      <DropError error={error} testID={`${testID}-error`} />
      <MultiDropZone busy={busy} dragging={dragging} labels={labels} layout={layout} testID={`${testID}-zone`} onChoose={choose} onPaste={canPaste ? paste : undefined} />
      <HiddenFileInput multiple accept={accept} testID={`${testID}-file`} onFiles={offer} />
    </View>
  );
};
