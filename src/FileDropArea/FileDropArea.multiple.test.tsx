import { act, fireEvent, render, screen } from '@testing-library/react';

import { FileDropArea } from './FileDropArea';
import { FileDropLayout } from './FileDropLayout';
import { JPG, LABELS, PDF, PNG, captureDialogs, pick, renderMultiArea, setClipboard } from './multiFileDropFixture';

const DOCX = new File(['x'], 'note.docx', { type: 'application/msword' });
const TXT = new File(['x'], 'list.txt', { type: 'text/plain' });

function clipboardItem(type: string): unknown {
  return { types: [type], getType: async () => new Blob(['x'], { type }) };
}

function names(mock: jest.Mock): string[][] {
  return mock.mock.calls.map(([files]: [File[]]) => files.map((file) => file.name));
}

describe('FileDropArea with multiple', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    setClipboard(undefined);
  });

  it('when several files are dropped, passes all of them once and in order', () => {
    const { onFiles } = renderMultiArea();

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [PNG, PDF, JPG] } });

    expect(names(onFiles)).toEqual([['first.png', 'second.pdf', 'third.jpg']]);
  });

  it('when several files are pasted on the page, passes all of them once and in order', () => {
    const { onFiles } = renderMultiArea();

    fireEvent.paste(document, { clipboardData: { files: [JPG, PNG] } });

    expect(names(onFiles)).toEqual([['third.jpg', 'first.png']]);
  });

  it('when several files are set on the hidden input, passes all of them', () => {
    const { onFiles } = renderMultiArea();
    const input = screen.getByTestId('area-file') as HTMLInputElement;

    fireEvent.change(input, { target: { files: [PDF, PNG] } });

    expect([input.multiple, names(onFiles)]).toEqual([true, [['second.pdf', 'first.png']]]);
  });

  it('when several files are chosen in the dialog, passes all of them', async () => {
    const dialogs = captureDialogs();
    const { onFiles } = renderMultiArea();
    fireEvent.click(screen.getByTestId('area-zone-choose'));

    await act(async () => pick(dialogs[0], [PDF, JPG]));

    expect([dialogs[0]?.multiple, names(onFiles)]).toEqual([true, [['second.pdf', 'third.jpg']]]);
  });

  it('when the dialog is cancelled, passes nothing', async () => {
    const dialogs = captureDialogs();
    const { onFiles, onReject } = renderMultiArea();
    fireEvent.click(screen.getByTestId('area-zone-choose'));

    await act(async () => {
      dialogs[0]?.dispatchEvent(new Event('cancel'));
    });

    expect([dialogs.length, names(onFiles), names(onReject)]).toEqual([1, [], []]);
  });

  it('when Paste is pressed with several images on the clipboard, passes each under its own name', async () => {
    setClipboard({ read: async () => [clipboardItem('image/png'), clipboardItem('image/png')] });
    const { onFiles } = renderMultiArea();

    await act(async () => {
      fireEvent.click(screen.getByTestId('area-zone-paste'));
    });

    expect(names(onFiles)).toEqual([['pasted.png', 'pasted-2.png']]);
  });

  it('when Paste is pressed with an empty clipboard, reports it as empty', async () => {
    setClipboard({ read: async () => [] });
    const onPasteEmpty = jest.fn();
    renderMultiArea({ onPasteEmpty });

    await act(async () => {
      fireEvent.click(screen.getByTestId('area-zone-paste'));
    });

    expect(onPasteEmpty).toHaveBeenCalledTimes(1);
  });

  it('when some dropped files are outside accept, passes the good ones and reports every refused one', () => {
    const { onFiles, onReject } = renderMultiArea();

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [DOCX, PNG, TXT, PDF] } });

    expect([names(onFiles), names(onReject)]).toEqual([[['first.png', 'second.pdf']], [['note.docx', 'list.txt']]]);
  });

  it('when every dropped file is outside accept, reports them all and passes nothing', () => {
    const { onFiles, onReject } = renderMultiArea();

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [DOCX, TXT] } });

    expect([names(onFiles), names(onReject)]).toEqual([[], [['note.docx', 'list.txt']]]);
  });

  it('in the compact layout, shows the Choose label on a button beside Paste', () => {
    setClipboard({ read: async () => [] });

    renderMultiArea({ layout: FileDropLayout.Compact });

    expect(screen.getByTestId('area-zone-choose')).toHaveTextContent(/^Choose files/);
    expect(screen.getByTestId('area-zone-paste').parentElement).toBe(screen.getByTestId('area-zone-choose').parentElement);
  });

  it('with autoFocusChoose, focuses the choose button on mount', () => {
    renderMultiArea({ autoFocusChoose: true });

    const active = document.activeElement;

    expect(active?.getAttribute('data-testid')).toBe('area-zone-choose');
  });

  it('with an error, shows it as an alert', () => {
    renderMultiArea({ error: 'note.docx was not added' });

    const alert = screen.queryByRole('alert');

    expect(alert?.textContent).toBe('note.docx was not added');
  });
});

describe('FileDropArea without multiple', () => {
  it('when several files are dropped, offers only the first', () => {
    const offered: string[] = [];
    const refused: string[] = [];
    const labels = { ...LABELS, remove: 'Remove', removeHint: 'Removes the file', preview: 'Chosen file' };
    render(<FileDropArea accept={['image/png']} file={null} labels={labels} testID="area" onFile={(file) => offered.push(file.name)} onReject={(file) => refused.push(file.name)} onRemove={jest.fn()} />);

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [PNG, DOCX] } });

    expect([offered, refused]).toEqual([['first.png'], []]);
  });
});
