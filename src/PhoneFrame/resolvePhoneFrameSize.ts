export const PHONE_FRAME_WIDTH = 240;
export const PHONE_FRAME_MIN_WIDTH = 160;
const HEIGHT_PER_WIDTH = 1.9;

export interface PhoneFrameSize {
  width: number;
  minHeight: number;
}

/** The frame's width, never under the minimum, and the phone-shaped height that goes with it. */
export function resolvePhoneFrameSize(width: number): PhoneFrameSize {
  const usable = Number.isFinite(width) ? Math.max(PHONE_FRAME_MIN_WIDTH, Math.round(width)) : PHONE_FRAME_WIDTH;
  return { width: usable, minHeight: Math.round(usable * HEIGHT_PER_WIDTH) };
}
