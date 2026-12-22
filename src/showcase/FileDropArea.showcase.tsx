import React from 'react';

import { StyleSheet, View } from 'react-native';

import { FeedbackUiProvider } from '@dloizides/ui-feedback';

import { FileDropArea } from '../FileDropArea/FileDropArea';
import { FieldDropZone } from '../FileDropArea/FieldDropZone';
import { FileDropLayout } from '../FileDropArea/FileDropLayout';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const GAP = 16;
const PHONE_WIDTH = 320;
const NARROW_WIDTH = 160;
const ACCEPT = ['application/pdf', 'image/png', 'image/jpeg'];
const LABELS = {
  prompt: 'showcase.fileDrop.prompt',
  dropPrompt: 'showcase.fileDrop.dropPrompt',
  hint: 'showcase.fileDrop.hint',
  choose: 'showcase.fileDrop.choose',
  chooseHint: 'showcase.fileDrop.chooseHint',
  paste: 'showcase.fileDrop.paste',
  pasteHint: 'showcase.fileDrop.pasteHint',
  remove: 'showcase.fileDrop.remove',
  removeHint: 'showcase.fileDrop.removeHint',
  preview: 'showcase.fileDrop.preview',
};

const styles = StyleSheet.create({ column: { gap: GAP, width: '100%' }, phone: { width: PHONE_WIDTH, maxWidth: '100%' }, narrow: { width: NARROW_WIDTH } });

export interface FileDropAreaShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: the full box, the compact strip, the strip at a 320 px phone width, the field-sized target at rest, dragged over, and at the 160 px minimum width. */
export const FileDropAreaShowcase = ({ theme }: FileDropAreaShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.column}>
      <FileDropArea accept={ACCEPT} file={null} labels={LABELS} layout={FileDropLayout.Full} testID="file-drop-full" onFile={() => undefined} onReject={() => undefined} onRemove={() => undefined} />
      <FileDropArea accept={ACCEPT} file={null} labels={LABELS} layout={FileDropLayout.Compact} testID="file-drop-compact" onFile={() => undefined} onReject={() => undefined} onRemove={() => undefined} />
      <View style={styles.phone}>
        <FileDropArea accept={ACCEPT} file={null} labels={LABELS} layout={FileDropLayout.Compact} testID="file-drop-compact-phone" onFile={() => undefined} onReject={() => undefined} onRemove={() => undefined} />
      </View>
      <FileDropArea accept={ACCEPT} file={null} labels={LABELS} layout={FileDropLayout.Field} testID="file-drop-field" onFile={() => undefined} onReject={() => undefined} onRemove={() => undefined} />
      <FieldDropZone dragging labels={LABELS} testID="file-drop-field-over" onChoose={() => undefined} />
      <View style={styles.narrow}>
        <FieldDropZone dragging={false} labels={LABELS} testID="file-drop-field-narrow" onChoose={() => undefined} />
      </View>
    </View>
  </FeedbackUiProvider>
);
