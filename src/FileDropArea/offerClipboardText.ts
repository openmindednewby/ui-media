import { readClipboardText } from './readClipboardText';

/** Passes the clipboard's text to `onText`; calls `onEmpty` when there is none or no `onText`. */
export async function offerClipboardText(onText?: (text: string) => void, onEmpty?: () => void): Promise<void> {
  const text = await readClipboardText();
  if (text.trim() !== '' && onText !== undefined) onText(text);
  else onEmpty?.();
}
