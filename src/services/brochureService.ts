import { Alert, Linking, Platform } from 'react-native';
import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as LegacyFileSystem from 'expo-file-system/legacy';
import * as IntentLauncher from 'expo-intent-launcher';
import * as Sharing from 'expo-sharing';

// Android Intent.FLAG_GRANT_READ_URI_PERMISSION = 1
const FLAG_GRANT_READ_URI_PERMISSION = 1;

interface PreparedBrochure {
  uri: string;
  contentUri?: string;
  safeName: string;
}

async function prepareBrochureFile(
  assetModule: number,
  fileName: string,
): Promise<PreparedBrochure> {
  const asset = Asset.fromModule(assetModule);

  // Encode spaces in asset.uri so Android java.net.URI parser in expo-asset does not throw URISyntaxException
  if (asset.uri && asset.uri.includes(' ')) {
    (asset as { uri: string }).uri = asset.uri.replace(/ /g, '%20');
  }

  if (!asset.localUri) {
    await asset.downloadAsync();
  }

  const sourceUri = asset.localUri ?? asset.uri;
  const normalized = fileName.trim().endsWith('.pdf')
    ? fileName.trim()
    : `${fileName.trim()}.pdf`;
  const safeName = normalized.replace(/\s+/g, '-');

  if (Platform.OS === 'web') {
    return { uri: sourceUri, safeName };
  }

  let localUri = sourceUri;
  let contentUri: string | undefined;

  try {
    const cachedFile = new File(Paths.cache, safeName);
    if (!cachedFile.exists) {
      try {
        await LegacyFileSystem.copyAsync({
          from: sourceUri,
          to: cachedFile.uri,
        });
      } catch {
        const sourceFile = new File(sourceUri);
        const base64 = await sourceFile.base64();
        cachedFile.write(base64, { encoding: 'base64' });
      }
    }

    if (cachedFile.exists) {
      localUri = cachedFile.uri;
    }

    if (Platform.OS === 'android') {
      try {
        contentUri = await LegacyFileSystem.getContentUriAsync(localUri);
      } catch {
        contentUri = (cachedFile as unknown as { contentUri?: string })
          .contentUri;
      }
    }
  } catch {
    if (Platform.OS === 'android' && localUri.startsWith('file://')) {
      try {
        contentUri = await LegacyFileSystem.getContentUriAsync(localUri);
      } catch {
        // Fallback handled by caller
      }
    }
  }

  return { uri: localUri, contentUri, safeName };
}

export async function openProductBrochure(
  assetModule: number,
  fileName: string,
): Promise<boolean> {
  try {
    const { uri, contentUri, safeName } = await prepareBrochureFile(
      assetModule,
      fileName,
    );

    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.open(uri, '_blank', 'noopener,noreferrer');
      } else {
        await Linking.openURL(uri);
      }
      return true;
    }

    if (Platform.OS === 'android') {
      const targetUri = contentUri ?? uri;
      try {
        await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
          data: targetUri,
          flags: FLAG_GRANT_READ_URI_PERMISSION,
          type: 'application/pdf',
        });
        return true;
      } catch {
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(uri, {
            dialogTitle: `Open ${safeName}`,
            mimeType: 'application/pdf',
            UTI: 'com.adobe.pdf',
          });
          return true;
        }
      }
    }

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        dialogTitle: `Open ${safeName}`,
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
      });
      return true;
    }

    await Linking.openURL(uri);
    return true;
  } catch (error) {
    console.warn('[Merlin Life Care] Brochure open error:', error);
    Alert.alert(
      'Unable to open brochure',
      'Make sure a PDF viewer such as Google Drive is installed, or use Share PDF to send it.',
    );
    return false;
  }
}

export async function shareProductBrochure(
  assetModule: number,
  fileName: string,
): Promise<boolean> {
  try {
    const { uri, safeName } = await prepareBrochureFile(assetModule, fileName);

    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.open(uri, '_blank', 'noopener,noreferrer');
      } else {
        await Linking.openURL(uri);
      }
      return true;
    }

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        dialogTitle: `Share ${safeName}`,
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
      });
      return true;
    }

    await Linking.openURL(uri);
    return true;
  } catch (error) {
    console.warn('[Merlin Life Care] Brochure sharing error:', error);
    Alert.alert(
      'Unable to share brochure',
      'The brochure could not be shared on this device. Please try again or contact support.',
    );
    return false;
  }
}
