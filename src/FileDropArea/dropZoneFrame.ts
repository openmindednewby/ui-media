import type { ViewStyle } from 'react-native';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const ACCENT_STEP = '500';

/** Border and fill of a drop target: dashed at rest, solid in the accent colour while a file is dragged over it. */
export function dropZoneFrame(theme: FeedbackTheme, dragging: boolean): ViewStyle {
  const { colors } = theme;
  return dragging
    ? { borderColor: theme.palette.primary[ACCENT_STEP], borderStyle: 'solid', backgroundColor: colors.surface }
    : { borderColor: colors.border, borderStyle: 'dashed', backgroundColor: colors.background };
}
