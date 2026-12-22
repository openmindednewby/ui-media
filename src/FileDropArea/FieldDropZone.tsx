import React from 'react';

import { Pressable, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import type { DropZoneProps } from './DropZone';
import { dropFieldFrame } from './dropZoneFrame';
import { fieldDropStyles } from './fieldDropStyles';
import { UploadGlyph } from './UploadGlyph';

const ACCENT_STEP = '500';
const LABEL_JOIN = '. ';
const HINT_JOIN = ' ';

/** The empty drop target sized as a form field: the dashed edge wraps only the field, which is the Choose button; prompt and hint share one line with an ellipsis; dragged over, it lights up and reads the drop prompt. */
export const FieldDropZone = ({ labels, dragging, onChoose, testID }: DropZoneProps): React.ReactElement => {
  const { theme } = useUi();
  const { colors } = theme;
  const accent = theme.palette.primary[ACCENT_STEP];

  return (
    <View style={fieldDropStyles.host} testID={testID}>
      <Pressable accessibilityHint={labels.chooseHint} accessibilityLabel={[labels.choose, labels.prompt, labels.hint].join(LABEL_JOIN)} accessibilityRole="button" style={[fieldDropStyles.field, dropFieldFrame(theme, dragging)]} testID={`${testID}-choose`} onPress={onChoose}>
        <UploadGlyph color={dragging ? accent : colors.textSecondary} lifted={dragging} testID={`${testID}-icon`} />
        <Text ellipsizeMode="tail" numberOfLines={1} style={[fieldDropStyles.prompt, { color: dragging ? accent : colors.text }]} testID={`${testID}-prompt`}>
          {dragging ? labels.dropPrompt : labels.prompt}
          {!dragging && <Text style={[fieldDropStyles.hint, { color: colors.textSecondary }]}>{`${HINT_JOIN}${labels.hint}`}</Text>}
        </Text>
      </Pressable>
    </View>
  );
};

export default FieldDropZone;
