import { AssetTileStatus } from './AssetTileStatus';

export interface AssetTileView {
  aspectRatio: number;
  showSkeleton: boolean;
  showImage: boolean;
  showError: boolean;
  downloadDisabled: boolean;
}

const SQUARE = 1;

const isUsableSize = (value: number): boolean => Number.isFinite(value) && value > 0;

/** What the tile shows for a status; the box keeps the asset's true width:height in every state. */
export function resolveAssetTileView(status: AssetTileStatus, width: number, height: number): AssetTileView {
  const aspectRatio = isUsableSize(width) && isUsableSize(height) ? width / height : SQUARE;
  return {
    aspectRatio,
    showSkeleton: status === AssetTileStatus.Generating,
    showImage: status === AssetTileStatus.Ready,
    showError: status === AssetTileStatus.Error,
    downloadDisabled: status !== AssetTileStatus.Ready,
  };
}
