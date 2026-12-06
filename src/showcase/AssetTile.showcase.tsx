import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { FeedbackUiProvider } from '@dloizides/ui-feedback';

import { AssetTile } from '../AssetTile/AssetTile';
import { AssetTileStatus } from '../AssetTile/AssetTileStatus';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const GAP = 16;
const PHONE_WIDTH = 320;
const WIDE_WIDTH = 420;
const SAMPLE_URI = 'https://ui.dloizides.com/favicon.png';
const COVER = { width: 1640, height: 624 };
const POST = { width: 1080, height: 1350 };
const LABELS = {
  image: 'showcase.assetTile.image',
  generating: 'showcase.assetTile.generating',
  download: 'showcase.assetTile.download',
  downloadHint: 'showcase.assetTile.downloadHint',
  replace: 'showcase.assetTile.replace',
  replaceHint: 'showcase.assetTile.replaceHint',
};
const noop = (): void => undefined;

const styles = StyleSheet.create({
  column: { gap: GAP, width: '100%' },
  phone: { width: PHONE_WIDTH, maxWidth: '100%' },
  wide: { width: WIDE_WIDTH, maxWidth: '100%' },
});

export interface AssetTileShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: a 1080x1350 post ready, a 1640x624 cover generating, and the cover failed with its error slot. */
export const AssetTileShowcase = ({ theme }: AssetTileShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.column}>
      <View style={styles.phone}>
        <AssetTile height={POST.height} labels={LABELS} status={AssetTileStatus.Ready} testID="asset-tile-ready" uri={SAMPLE_URI} width={POST.width} onDownload={noop} onReplace={noop} />
      </View>
      <View style={styles.wide}>
        <AssetTile height={COVER.height} labels={LABELS} status={AssetTileStatus.Generating} testID="asset-tile-generating" width={COVER.width} onDownload={noop} onReplace={noop} />
      </View>
      <View style={styles.wide}>
        <AssetTile error={<Text>{LABELS.image}</Text>} height={COVER.height} labels={LABELS} status={AssetTileStatus.Error} testID="asset-tile-error" width={COVER.width} onReplace={noop} />
      </View>
    </View>
  </FeedbackUiProvider>
);
