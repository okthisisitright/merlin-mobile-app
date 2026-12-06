import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import type { ResultPresentation } from './resultPresentation';
import { doseSheetHtml } from './doseSheetAssets';
import { createWebDosePdf } from './doseSheetBrowser';
export { createWebDoseImage as exportDoseWebImage } from './doseSheetBrowser';
export async function shareDoseFile(uri: string, format: 'image' | 'pdf') {
  if (!(await Sharing.isAvailableAsync())) throw new Error('Sharing is unavailable on this device.');
  await Sharing.shareAsync(uri, {
    mimeType: format === 'image' ? 'image/png' : 'application/pdf',
    UTI: format === 'image' ? 'public.png' : 'com.adobe.pdf',
    dialogTitle: 'Share dose calculation',
  });
}
export async function exportDosePdf(p: ResultPresentation): Promise<string | undefined> {
  if (Platform.OS === 'web') return createWebDosePdf(p);
  const printed = await Print.printToFileAsync({ html: await doseSheetHtml(p), base64: true });
  let shareUri = printed.uri;
  if (printed.base64) {
    const cachedPdf = new File(Paths.cache, 'Merlin-dose-calculation.pdf');
    cachedPdf.write(printed.base64, { encoding: 'base64' });
    shareUri = cachedPdf.uri;
  }
  await shareDoseFile(shareUri, 'pdf');
}
