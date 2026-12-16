import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const PAD = 12;
const RADIUS = 10;
const SIZE = 15;
const ERROR_STEP = '500';

const styles = StyleSheet.create({
  error: { padding: PAD, borderRadius: RADIUS, borderWidth: 1 },
  text: { fontSize: SIZE },
});

export interface DropErrorProps {
  error?: string;
  testID: string;
}

/** The alert above a drop target; nothing when there is no error text. */
export const DropError = ({ error, testID }: DropErrorProps): React.ReactElement | null => {
  const { theme } = useUi();
  const tone = theme.semantic.error[ERROR_STEP];
  if (error === undefined || error === '') return null;

  return (
    <View accessibilityRole="alert" style={[styles.error, { borderColor: tone, backgroundColor: theme.colors.surface }]} testID={testID}>
      <Text style={[styles.text, { color: tone }]}>{error}</Text>
    </View>
  );
};
