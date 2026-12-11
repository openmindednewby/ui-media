import { fireEvent, render, screen } from '@testing-library/react';

import { FileDropArea } from './FileDropArea';

const LABELS = {
  prompt: 'Paste or choose a file',
  dropPrompt: 'Drop to add',
  hint: 'PDF, PNG or JPG',
  choose: 'Choose file',
  chooseHint: 'Opens the file picker',
  paste: 'Paste',
  pasteHint: 'Pastes from the clipboard',
  remove: 'Remove',
  removeHint: 'Removes the file',
  preview: 'Chosen file',
};
const ACCEPT = ['application/pdf', 'image/png'];
const PNG = new File(['x'], 'shot.png', { type: 'image/png' });
const DOCX = new File(['x'], 'note.docx', { type: 'application/msword' });
const CHOSEN = new File(['y'], 'chosen.pdf', { type: 'application/pdf' });

interface Handlers {
  onFile: jest.Mock;
  onReject: jest.Mock;
}

function renderArea(file: File | null = null): Handlers {
  const handlers = { onFile: jest.fn(), onReject: jest.fn() };
  render(<FileDropArea accept={ACCEPT} file={file} labels={LABELS} testID="area" onRemove={jest.fn()} {...handlers} />);
  return handlers;
}

function fileInput(): HTMLInputElement {
  return screen.getByTestId('area-file') as HTMLInputElement;
}

describe('FileDropArea hidden file input', () => {
  it('when an accepted file is set on the input, offers it', () => {
    const { onFile } = renderArea();

    fireEvent.change(fileInput(), { target: { files: [PNG] } });

    expect(onFile).toHaveBeenCalledWith(PNG);
  });

  it('when a file outside accept is set on the input, rejects it instead', () => {
    const { onFile, onReject } = renderArea();

    fireEvent.change(fileInput(), { target: { files: [DOCX] } });

    expect([onFile.mock.calls.length, onReject.mock.calls[0]?.[0]]).toEqual([0, DOCX]);
  });

  it('with accept given, mirrors it as one single-file hidden input', () => {
    renderArea();

    const input = fileInput();

    expect([input.type, input.accept, input.multiple, input.hidden]).toEqual(['file', 'application/pdf,image/png', false, true]);
  });

  it('with a file already chosen, keeps the input mounted', () => {
    const { onFile } = renderArea(CHOSEN);

    fireEvent.change(fileInput(), { target: { files: [PNG] } });

    expect(onFile).toHaveBeenCalledWith(PNG);
  });
});
