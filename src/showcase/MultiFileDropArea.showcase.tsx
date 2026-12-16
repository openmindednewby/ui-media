import React from 'react';

import { StyleSheet, View } from 'react-native';

import { FeedbackUiProvider } from '@dloizides/ui-feedback';

import { FileDropArea } from '../FileDropArea/FileDropArea';
import { FileDropLayout } from '../FileDropArea/FileDropLayout';

import type { MultiFileDropLabels } from '../FileDropArea/types';
import type { FeedbackTheme } from '@dloizides/ui-feedback';

const GAP = 16;
const ACCEPT = ['application/pdf', 'image/png', 'image/jpeg'];
const LABELS: MultiFileDropLabels = {
  prompt: 'showcase.multiFileDrop.prompt',
  dropPrompt: 'showcase.multiFileDrop.dropPrompt',
  hint: 'showcase.multiFileDrop.hint',
  choose: 'showcase.multiFileDrop.choose',
  chooseHint: 'showcase.multiFileDrop.chooseHint',
  paste: 'showcase.multiFileDrop.paste',
  pasteHint: 'showcase.multiFileDrop.pasteHint',
  busy: 'showcase.multiFileDrop.busy',
};

const styles = StyleSheet.create({ column: { gap: GAP, width: '100%' } });

export interface MultiFileDropAreaShowcaseProps {
  theme: FeedbackTheme;
  labels?: MultiFileDropLabels;
}

/** Showcase story: FileDropArea with `multiple` as a box and as a strip, each at rest and busy. */
export const MultiFileDropAreaShowcase = ({ theme, labels = LABELS }: MultiFileDropAreaShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.column}>
      {[FileDropLayout.Full, FileDropLayout.Compact].flatMap((layout) => [false, true].map((busy) => (
        <FileDropArea key={`${layout}-${String(busy)}`} multiple accept={ACCEPT} busy={busy} labels={labels} layout={layout} testID={`multi-file-drop-${layout}${busy ? '-busy' : ''}`} onFiles={() => undefined} onReject={() => undefined} />
      )))}
    </View>
  </FeedbackUiProvider>
);
