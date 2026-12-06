import { fireEvent, render, screen } from '@testing-library/react';

import { AssetTile } from './AssetTile';
import { AssetTileStatus } from './AssetTileStatus';
import { resolveAssetTileView } from './resolveAssetTileView';

const COVER = { width: 1640, height: 624 };
const URI = 'https://example.test/cover.png';
const LABELS = {
  image: 'Cover image',
  generating: 'Making',
  download: 'Download',
  downloadHint: 'Saves the image',
  replace: 'Replace',
  replaceHint: 'Picks another image',
};

function renderTile(status: AssetTileStatus, handlers: { onDownload: jest.Mock; onReplace: jest.Mock }): ReturnType<typeof render> {
  return render(
    <AssetTile height={COVER.height} labels={LABELS} status={status} testID="tile" uri={URI} width={COVER.width} onDownload={handlers.onDownload} onReplace={handlers.onReplace} />,
  );
}

describe('resolveAssetTileView', () => {
  it('with a 1640x624 image in every state, keeps the 1640:624 box', () => {
    const states = [AssetTileStatus.Generating, AssetTileStatus.Ready, AssetTileStatus.Error];

    const ratios = states.map((status) => resolveAssetTileView(status, COVER.width, COVER.height).aspectRatio);

    expect(ratios).toEqual([1640 / 624, 1640 / 624, 1640 / 624]);
  });

  it('while generating, shows the skeleton and disables Download', () => {
    const view = resolveAssetTileView(AssetTileStatus.Generating, COVER.width, COVER.height);

    expect(view).toMatchObject({ showSkeleton: true, showImage: false, downloadDisabled: true, showError: false });
  });

  it('when ready, shows the image and enables Download', () => {
    const view = resolveAssetTileView(AssetTileStatus.Ready, COVER.width, COVER.height);

    expect(view).toMatchObject({ showSkeleton: false, showImage: true, downloadDisabled: false, showError: false });
  });

  it('with an unusable size, falls back to a square box', () => {
    const view = resolveAssetTileView(AssetTileStatus.Ready, 0, COVER.height);

    expect(view.aspectRatio).toBe(1);
  });
});

describe('AssetTile', () => {
  it('while generating, renders the skeleton and Download does nothing', () => {
    const handlers = { onDownload: jest.fn(), onReplace: jest.fn() };
    renderTile(AssetTileStatus.Generating, handlers);

    fireEvent.click(screen.getByTestId('tile-download'));

    expect(screen.getByTestId('tile-skeleton')).toBeTruthy();
    expect(handlers.onDownload).not.toHaveBeenCalled();
  });

  it('generating then ready then Replace pressed, fires onReplace once and drops the skeleton', () => {
    const handlers = { onDownload: jest.fn(), onReplace: jest.fn() };
    const { rerender } = renderTile(AssetTileStatus.Generating, handlers);
    rerender(
      <AssetTile height={COVER.height} labels={LABELS} status={AssetTileStatus.Ready} testID="tile" uri={URI} width={COVER.width} onDownload={handlers.onDownload} onReplace={handlers.onReplace} />,
    );

    fireEvent.click(screen.getByTestId('tile-replace'));

    expect(handlers.onReplace).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('tile-skeleton')).toBeNull();
  });

  it('on error, renders the error slot in the same box', () => {
    render(
      <AssetTile error={<span data-testid="reason">Needs a wide photo</span>} height={COVER.height} labels={LABELS} status={AssetTileStatus.Error} testID="tile" uri={null} width={COVER.width} />,
    );

    const reason = screen.getByTestId('reason');

    expect(screen.getByTestId('tile-box').contains(reason)).toBe(true);
  });
});
