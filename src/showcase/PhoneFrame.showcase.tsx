import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { FeedbackUiProvider } from '@dloizides/ui-feedback';

import { PhoneFrame } from '../PhoneFrame/PhoneFrame';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const GAP = 16;
const NARROW_WIDTH = 200;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

export interface PhoneFrameShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: a phone frame at the default 240 px and a narrow 200 px one, each holding a screen preview. */
export const PhoneFrameShowcase = ({ theme }: PhoneFrameShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.row}>
      <PhoneFrame accessibilityHint="showcase.phoneFrame.hint" accessibilityLabel="showcase.phoneFrame.label" testID="phone-frame-default">
        <Text style={{ color: theme.colors.text }}>showcase.phoneFrame.screen</Text>
      </PhoneFrame>
      <PhoneFrame accessibilityHint="showcase.phoneFrame.hint" accessibilityLabel="showcase.phoneFrame.label" testID="phone-frame-narrow" width={NARROW_WIDTH}>
        <Text style={{ color: theme.colors.text }}>showcase.phoneFrame.screen</Text>
      </PhoneFrame>
    </View>
  </FeedbackUiProvider>
);
