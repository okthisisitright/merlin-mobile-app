import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import { Platform } from 'react-native';
import type { ResultPresentation } from './resultPresentation';
import { buildDoseSheetHtml } from './doseSheetHtml';
export async function assetData(module: number, mime:string) {
  const asset=Asset.fromModule(module);
  await asset.downloadAsync();
  if(Platform.OS !== 'web') return `data:${mime};base64,${await new File(asset.localUri??asset.uri).base64()}`;
  const blob=await (await fetch(asset.uri)).blob();
  return new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob);});
}
export async function getDoseAssets(p:ResultPresentation) {
  const [primary,companion,font,boldFont]=await Promise.all([
    assetData(p.product.image as number,'image/webp'),
    p.companion?assetData(p.companion.product.image as number,'image/webp'):Promise.resolve(undefined),
    assetData(require('../../assets/fonts/GoogleSans-Regular.ttf'),'font/ttf'),
    assetData(require('../../assets/fonts/GoogleSans-Bold.ttf'),'font/ttf'),
  ]);
  return {primary,companion,font,boldFont};
}

export async function doseSheetHtml(p:ResultPresentation) { return buildDoseSheetHtml(p,await getDoseAssets(p)); }
