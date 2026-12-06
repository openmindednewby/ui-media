import React, { useMemo } from 'react';

import { Image, StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { AssetTileStatus } from './AssetTileStatus';
import { resolveAssetTileView } from './resolveAssetTileView';

export interface AssetTileLabels {
  image: string;
  generating: string;
  download: string;
  downloadHint: string;
  replace: string;
  replaceHint: string;
}

export interface AssetTileProps {
  /** Asset size in pixels; the box keeps this ratio in every state. */
  width: number;
  height: number;
  status: AssetTileStatus;
  uri?: string | null;
  labels: AssetTileLabels;
  onDownload?: () => void;
  onReplace?: () => void;
  /** Header slot above the box, e.g. a platform post frame. */
  header?: React.ReactNode;
  /** Error slot shown inside the box when status is Error. */
  error?: React.ReactNode;
  testID?: string;
}

const GAP = 8;
const RADIUS = 8;

const styles = StyleSheet.create({
  root: { gap: GAP, width: '100%' },
  box: { width: '100%', overflow: 'hidden', borderRadius: RADIUS, borderWidth: 1 },
  fill: { ...StyleSheet.absoluteFillObject },
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', padding: GAP },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

export const AssetTile = ({
  width,
  height,
  status,
  uri,
  labels,
  onDownload,
  onReplace,
  header,
  error,
  testID = 'asset-tile',
}: AssetTileProps): React.ReactElement => {
  const { theme } = useUi();
  const view = useMemo(() => resolveAssetTileView(status, width, height), [status, width, height]);
  const hasUri = uri !== undefined && uri !== null && uri !== '';
  const boxStyle = [styles.box, { aspectRatio: view.aspectRatio, borderColor: theme.colors.border, backgroundColor: theme.colors.surface }];

  return (
    <View style={styles.root} testID={testID}>
      {header}
      <View style={boxStyle} testID={`${testID}-box`}>
        {view.showSkeleton ? (
          <View
            accessibilityLabel={labels.generating}
            accessibilityLiveRegion="polite"
            style={[styles.fill, { backgroundColor: theme.colors.border }]}
            testID={`${testID}-skeleton`}
          />
        ) : null}
        {view.showImage && hasUri ? (
          <Image accessibilityLabel={labels.image} resizeMode="cover" source={{ uri }} style={styles.fill} testID={`${testID}-image`} />
        ) : null}
        {view.showError ? <View style={styles.center}>{error}</View> : null}
      </View>
      <View style={styles.actions}>
        {onDownload !== undefined ? (
          <Button
            accessibilityHint={labels.downloadHint}
            accessibilityLabel={labels.download}
            autoLoading={false}
            disabled={view.downloadDisabled}
            label={labels.download}
            testID={`${testID}-download`}
            variant="outline"
            onPress={onDownload}
          />
        ) : null}
        {onReplace !== undefined ? (
          <Button
            accessibilityHint={labels.replaceHint}
            accessibilityLabel={labels.replace}
            autoLoading={false}
            label={labels.replace}
            testID={`${testID}-replace`}
            variant="ghost"
            onPress={onReplace}
          />
        ) : null}
      </View>
    </View>
  );
};
