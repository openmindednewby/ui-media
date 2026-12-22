import { StyleSheet } from 'react-native';

export const FIELD_MIN_WIDTH = 160;
const TOUCH_MIN = 44;
const PAD_X = 12;
const RADIUS = 10;
const BORDER = 2;
const GAP = 8;
const PROMPT_SIZE = 14;
const HINT_SIZE = 13;

export const fieldDropStyles = StyleSheet.create({
  host: { width: '100%', minWidth: FIELD_MIN_WIDTH },
  field: { minHeight: TOUCH_MIN, minWidth: FIELD_MIN_WIDTH, paddingHorizontal: PAD_X, borderRadius: RADIUS, borderWidth: BORDER, gap: GAP, flexDirection: 'row', alignItems: 'center', width: '100%' },
  prompt: { flex: 1, minWidth: 0, fontSize: PROMPT_SIZE, fontWeight: '700' },
  hint: { fontSize: HINT_SIZE, fontWeight: '400' },
});
