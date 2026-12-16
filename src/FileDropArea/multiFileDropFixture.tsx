import { render } from '@testing-library/react';

import { FileDropArea } from './FileDropArea';
import type { MultiFileDropAreaProps } from './MultiFileDropArea';

export const LABELS = {
  prompt: 'Drop files here',
  dropPrompt: 'Drop to add',
  hint: 'PDF, PNG or JPG',
  choose: 'Choose files',
  chooseHint: 'Opens the file picker',
  paste: 'Paste',
  pasteHint: 'Pastes from the clipboard',
  busy: 'Adding files',
};
export const PNG = new File(['a'], 'first.png', { type: 'image/png' });
export const PDF = new File(['b'], 'second.pdf', { type: 'application/pdf' });
export const JPG = new File(['c'], 'third.jpg', { type: 'image/jpeg' });

const ACCEPT = ['application/pdf', 'image/png', 'image/jpeg'];

export interface MultiArea {
  onFiles: jest.Mock;
  onReject: jest.Mock;
  update: (next: Partial<MultiFileDropAreaProps>) => void;
}

export function renderMultiArea(initial: Partial<MultiFileDropAreaProps> = {}): MultiArea {
  const onFiles = jest.fn();
  const onReject = jest.fn();
  const area = (props: Partial<MultiFileDropAreaProps>): React.ReactElement => (
    <FileDropArea multiple accept={ACCEPT} labels={LABELS} testID="area" onFiles={onFiles} onReject={onReject} {...props} />
  );
  const { rerender } = render(area(initial));
  return { onFiles, onReject, update: (next) => rerender(area({ ...initial, ...next })) };
}

export function setClipboard(value: unknown): void {
  Object.defineProperty(navigator, 'clipboard', { value, configurable: true, writable: true });
}

export function captureDialogs(): HTMLInputElement[] {
  const dialogs: HTMLInputElement[] = [];
  jest.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(function open(this: HTMLInputElement) {
    dialogs.push(this);
  });
  return dialogs;
}

export function pick(dialog: HTMLInputElement | undefined, files: File[]): void {
  if (dialog === undefined) throw new Error('no file dialog was opened');
  Object.defineProperty(dialog, 'files', { value: files });
  dialog.dispatchEvent(new Event('change'));
}
