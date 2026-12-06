import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

export interface PostCaptionProps {
  caption?: string;
  /** Caption lines shown before it is cut; all lines when omitted. */
  captionLines?: number;
  /** Actions slot under the caption, e.g. Copy and open. */
  actions?: React.ReactNode;
  testID?: string;
}

const GAP = 8;
const CAPTION_LINE_HEIGHT = 20;
const CAPTION_SIZE = 14;

const styles = StyleSheet.create({
  column: { gap: GAP, width: '100%', minWidth: 0 },
  caption: { fontSize: CAPTION_SIZE, lineHeight: CAPTION_LINE_HEIGHT },
});

/** A post's caption with an actions slot under it; place it beside or under a PostFrame. */
export const PostCaption = ({ caption, captionLines, actions, testID = 'post-caption' }: PostCaptionProps): React.ReactElement => {
  const { theme } = useUi();
  const hasCaption = caption !== undefined && caption !== '';

  return (
    <View style={styles.column} testID={testID}>
      {hasCaption ? (
        <Text selectable numberOfLines={captionLines} style={[styles.caption, { color: theme.colors.text }]} testID={`${testID}-text`}>
          {caption}
        </Text>
      ) : null}
      {actions}
    </View>
  );
};
