import { act, createEvent, fireEvent, screen } from '@testing-library/react';

import { PDF, PNG, captureDialogs, pick, renderMultiArea, setClipboard } from './multiFileDropFixture';

describe('FileDropArea with multiple while busy', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    setClipboard(undefined);
  });

  it('when files are dropped, takes none and keeps the browser from opening them', () => {
    const { onFiles } = renderMultiArea({ busy: true });
    const area = screen.getByTestId('area');
    const drop = createEvent.drop(area, { dataTransfer: { files: [PNG] } });

    fireEvent(area, drop);

    expect([onFiles.mock.calls.length, drop.defaultPrevented]).toEqual([0, true]);
  });

  it('when files are pasted on the page, takes none', () => {
    const { onFiles } = renderMultiArea({ busy: true });

    fireEvent.paste(document, { clipboardData: { files: [PNG] } });

    expect(onFiles).not.toHaveBeenCalled();
  });

  it('when text is pasted on the page, passes no text', () => {
    const onPasteText = jest.fn();
    renderMultiArea({ busy: true, onPasteText });

    fireEvent.paste(document, { clipboardData: { files: [], getData: () => 'some text' } });

    expect(onPasteText).not.toHaveBeenCalled();
  });

  it('when files are picked in a dialog opened before the work began, takes none', async () => {
    const dialogs = captureDialogs();
    const { onFiles, update } = renderMultiArea();
    fireEvent.click(screen.getByTestId('area-zone-choose'));
    update({ busy: true });

    await act(async () => pick(dialogs[0], [PDF]));

    expect(onFiles).not.toHaveBeenCalled();
  });

  it('when files are dragged over, refuses the drop and keeps the busy text', () => {
    renderMultiArea({ busy: true });
    const dataTransfer = { files: [], dropEffect: 'copy' };

    fireEvent.dragOver(screen.getByTestId('area'), { dataTransfer });

    expect([dataTransfer.dropEffect, screen.getByTestId('area-zone-prompt').textContent]).toEqual(['none', 'Adding files']);
  });

  it('when the work begins, changes the text of the live region that was already there', () => {
    const { update } = renderMultiArea();
    const region = screen.getByTestId('area-zone-prompt');
    const before = region.textContent;

    update({ busy: true });

    expect([region.getAttribute('aria-live'), before, region.textContent, region.isConnected]).toEqual(['polite', 'Drop files here', 'Adding files', true]);
  });

  it('when Choose and Paste are pressed, neither does anything', async () => {
    const read = jest.fn(async () => []);
    setClipboard({ read });
    const dialogs = captureDialogs();
    renderMultiArea({ busy: true });

    await act(async () => {
      fireEvent.click(screen.getByTestId('area-zone-choose'));
      fireEvent.click(screen.getByTestId('area-zone-paste'));
    });

    expect([dialogs.length, read.mock.calls.length, screen.getByTestId('area-zone-choose').getAttribute('aria-busy')]).toEqual([0, 0, 'true']);
  });

  it('when the work ends, takes files again', () => {
    const { onFiles, update } = renderMultiArea({ busy: true });
    update({ busy: false });

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [PNG, PDF] } });

    expect(onFiles).toHaveBeenCalledWith([PNG, PDF]);
  });

  it('when the work ends and the focused Choose button had lost focus to it, gives the focus back', () => {
    const { update } = renderMultiArea({ autoFocusChoose: true });
    update({ busy: true });
    screen.getByTestId('area-zone-choose').blur();

    update({ busy: false });

    expect(document.activeElement).toBe(screen.getByTestId('area-zone-choose'));
  });

  it('when the work ends and focus has moved elsewhere, leaves it there', () => {
    const { update } = renderMultiArea({ autoFocusChoose: true });
    const other = document.body.appendChild(document.createElement('button'));
    update({ busy: true });
    other.focus();

    update({ busy: false });

    const active = document.activeElement;
    other.remove();
    expect(active).toBe(other);
  });
});
