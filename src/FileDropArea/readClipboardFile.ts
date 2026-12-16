const PASTED_FILE_STEM = 'pasted';
const IMAGE_PREFIX = 'image/';
const PDF_TYPE = 'application/pdf';

function isFileType(type: string): boolean {
  return type.startsWith(IMAGE_PREFIX) || type === PDF_TYPE;
}

async function clipboardFile(item: ClipboardItem, stem: string): Promise<File | null> {
  const type = item.types.find(isFileType);
  if (type === undefined) return null;
  const blob = await item.getType(type);
  return new File([blob], `${stem}.${type.split('/')[1] ?? ''}`, { type });
}

function readableClipboard(): Clipboard | null {
  const clip = typeof navigator === 'undefined' ? undefined : navigator.clipboard;
  return clip === undefined || typeof clip.read !== 'function' ? null : clip;
}

/** Reads the first image or PDF on the clipboard as a File; null when there is none or reading is refused. */
export async function readClipboardFile(): Promise<File | null> {
  const clip = readableClipboard();
  if (clip === null) return null;
  try {
    const items = await clip.read();
    const item = items.find((entry) => entry.types.some(isFileType));
    return item === undefined ? null : await clipboardFile(item, PASTED_FILE_STEM);
  } catch {
    return null;
  }
}

/** Reads every image and PDF on the clipboard as files named pasted, pasted-2, ...; empty when there is none or reading is refused. */
export async function readClipboardFiles(): Promise<File[]> {
  const clip = readableClipboard();
  if (clip === null) return [];
  try {
    const items = (await clip.read()).filter((entry) => entry.types.some(isFileType));
    const files = await Promise.all(items.map((item, index) => clipboardFile(item, index === 0 ? PASTED_FILE_STEM : `${PASTED_FILE_STEM}-${index + 1}`)));
    return files.filter((file): file is File => file !== null);
  } catch {
    return [];
  }
}
