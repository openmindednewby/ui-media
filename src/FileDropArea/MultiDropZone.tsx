import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { dropZoneFrame } from './dropZoneFrame';
import { FileDropLayout } from './FileDropLayout';
import type { MultiFileDropLabels } from './types';
import { UploadGlyph } from './UploadGlyph';

const RADIUS = 12;
const BORDER = 2;
const GAP = 10;
const LINE_GAP = 2;
const BOX_PAD = 20;
const STRIP_PAD_X = 12;
const STRIP_PAD_Y = 8;
const STRIP_TEXT_WIDTH = 200;
const BOX_PROMPT_SIZE = 17;
const BOX_HINT_SIZE = 14;
const STRIP_PROMPT_SIZE = 15;
const STRIP_HINT_SIZE = 13;
const ACCENT_STEP = '500';

const styles = StyleSheet.create({
  zone: { borderRadius: RADIUS, borderWidth: BORDER, gap: GAP, alignItems: 'center', width: '100%' },
  prompt: { fontWeight: '700' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

const box = StyleSheet.create({
  zone: { padding: BOX_PAD },
  text: { gap: GAP, maxWidth: '100%' },
  lines: { gap: GAP },
  prompt: { fontSize: BOX_PROMPT_SIZE, textAlign: 'center' },
  hint: { fontSize: BOX_HINT_SIZE, textAlign: 'center' },
  actions: { justifyContent: 'center' },
});

const strip = StyleSheet.create({
  zone: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: STRIP_PAD_X, paddingVertical: STRIP_PAD_Y },
  text: { flexDirection: 'row', alignItems: 'center', gap: GAP, flexGrow: 1, flexShrink: 1, flexBasis: STRIP_TEXT_WIDTH },
  lines: { flex: 1, minWidth: 0, gap: LINE_GAP },
  prompt: { fontSize: STRIP_PROMPT_SIZE },
  hint: { fontSize: STRIP_HINT_SIZE },
  actions: { justifyContent: 'flex-start' },
});

export interface MultiDropZoneProps {
  labels: MultiFileDropLabels;
  layout: FileDropLayout;
  dragging: boolean;
  busy: boolean;
  onChoose: () => void;
  onPaste?: () => void;
  testID: string;
}

function promptOf({ labels, busy, dragging }: Pick<MultiDropZoneProps, 'labels' | 'busy' | 'dragging'>): string {
  if (busy) return labels.busy;
  return dragging ? labels.dropPrompt : labels.prompt;
}

/** The drop target for several files: a box or a strip whose prompt is a live region, with Choose and Paste side by side; `busy` puts Choose in its loading state and turns Paste off. */
export const MultiDropZone = ({ labels, layout, dragging, busy, onChoose, onPaste, testID }: MultiDropZoneProps): React.ReactElement => {
  const { theme } = useUi();
  const { colors } = theme;
  const accent = theme.palette.primary[ACCENT_STEP];
  const isStrip = layout === FileDropLayout.Compact;
  const look = isStrip ? strip : box;

  return (
    <View style={[styles.zone, look.zone, dropZoneFrame(theme, dragging)]} testID={testID}>
      <View style={look.text}>
        {isStrip && <UploadGlyph color={dragging ? accent : colors.textSecondary} testID={`${testID}-icon`} />}
        <View style={look.lines}>
          <Text accessibilityLiveRegion="polite" style={[styles.prompt, look.prompt, { color: dragging ? accent : colors.text }]} testID={`${testID}-prompt`}>
            {promptOf({ labels, busy, dragging })}
          </Text>
          <Text style={[look.hint, { color: colors.textSecondary }]} testID={`${testID}-hint`}>{labels.hint}</Text>
        </View>
      </View>
      <View style={[styles.actions, look.actions]}>
        <Button accessibilityHint={labels.chooseHint} accessibilityLabel={labels.choose} label={labels.choose} loading={busy} testID={`${testID}-choose`} variant="outline" onPress={onChoose} />
        {onPaste !== undefined && <Button accessibilityHint={labels.pasteHint} accessibilityLabel={labels.paste} disabled={busy} label={labels.paste} testID={`${testID}-paste`} variant="outline" onPress={onPaste} />}
      </View>
    </View>
  );
};
