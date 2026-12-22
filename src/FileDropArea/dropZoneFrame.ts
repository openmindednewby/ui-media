import type { ViewStyle } from 'react-native';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const ACCENT_STEP = '500';
const TINT_STEP = '50';

/** Border and fill of a drop target: dashed at rest, solid in the accent colour while a file is dragged over it. */
export function dropZoneFrame(theme: FeedbackTheme, dragging: boolean): ViewStyle {
  const { colors } = theme;
  return dragging
    ? { borderColor: theme.palette.primary[ACCENT_STEP], borderStyle: 'solid', backgroundColor: colors.surface }
    : { borderColor: colors.border, borderStyle: 'dashed', backgroundColor: colors.background };
}

/** Edge and fill of the field-sized drop target: dashed at rest; dragged over, a solid accent edge on the primary tint (surface when the theme has no tint step). */
export function dropFieldFrame(theme: FeedbackTheme, dragging: boolean): ViewStyle {
  const { colors } = theme;
  return dragging
    ? { borderColor: theme.palette.primary[ACCENT_STEP], borderStyle: 'solid', backgroundColor: theme.palette.primary[TINT_STEP] ?? colors.surface }
    : { borderColor: colors.border, borderStyle: 'dashed', backgroundColor: colors.background };
}
