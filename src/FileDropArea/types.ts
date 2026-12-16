/** Pre-localized text of the file drop area; the package ships no strings. */
export interface FileDropLabels {
  prompt: string;
  dropPrompt: string;
  hint: string;
  choose: string;
  chooseHint: string;
  paste: string;
  pasteHint: string;
  remove: string;
  removeHint: string;
  preview: string;
}

/** Text of the drop area that takes several files; `busy` is shown and read out while the caller works. */
export interface MultiFileDropLabels extends Omit<FileDropLabels, 'remove' | 'removeHint' | 'preview'> {
  busy: string;
}
