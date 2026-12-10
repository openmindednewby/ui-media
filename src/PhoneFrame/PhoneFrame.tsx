import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { PHONE_FRAME_WIDTH, resolvePhoneFrameSize } from './resolvePhoneFrameSize';

const BEZEL = 8;
const RADIUS = 28;
const GAP = 8;

const styles = StyleSheet.create({
  frame: { alignSelf: 'center', borderRadius: RADIUS, borderWidth: BEZEL, gap: GAP, maxWidth: '100%', paddingHorizontal: 10, paddingVertical: 14 },
});

export interface PhoneFrameProps {
  children: React.ReactNode;
  accessibilityLabel: string;
  accessibilityHint: string;
  width?: number;
  testID?: string;
}

/** A phone outline at a set width and a phone's height that holds a preview of an app screen. */
export const PhoneFrame = ({ children, accessibilityLabel, accessibilityHint, width = PHONE_FRAME_WIDTH, testID = 'phone-frame' }: PhoneFrameProps): React.ReactElement => {
  const { theme } = useUi();
  const size = resolvePhoneFrameSize(width);
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} style={[styles.frame, { backgroundColor: theme.colors.surface, borderColor: theme.colors.text, minHeight: size.minHeight, width: size.width }]} testID={testID}>
      {children}
    </View>
  );
};
