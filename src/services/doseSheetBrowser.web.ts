import type { PDFFont } from 'pdf-lib';
import { doseSheetHtml, getDoseAssets } from './doseSheetAssets';
import type { ResultPresentation } from './resultPresentation';
function bytes(data:string) { return Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0)); }
async function png(data:string) {
 const image=new Image();image.src=data;await image.decode();
 const scale=Math.min(1,700/Math.max(image.width,image.height));const canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d')!.drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/png');
}
export async function createWebDosePdf(p:ResultPresentation):Promise<string> {
 // The self-contained browser builds avoid tslib ESM interop in Metro; load only on export.
 const { PDFDocument, rgb } = await import('pdf-lib/dist/pdf-lib.js');
 const { default: fontkit } = await import('@pdf-lib/fontkit/dist/fontkit.umd.js');
 const assets=await getDoseAssets(p),pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);
 const [regular,bold]=await Promise.all([pdf.embedFont(bytes(assets.font),{subset:true}),pdf.embedFont(bytes(assets.boldFont),{subset:true})]);
 let page=pdf.addPage([595.28,841.89]),y=790;
 const ink=rgb(0.145,0.184,0.204),green=rgb(0.14,0.38,0.24);
 const need=(height:number)=>{if(y-height<54){page=pdf.addPage([595.28,841.89]);y=790;}};
 const text=(value:string,size=12,font:PDFFont=regular,color=ink)=>{
  for(const paragraph of value.split('\n')) {let line='';for(const word of paragraph.split(/\s+/)){const next=line?line+' '+word:word;if(font.widthOfTextAtSize(next,size)>487&&line){need(size*1.5);page.drawText(line,{x:54,y,size,font,color});y-=size*1.5;line=word;}else line=next;}if(line){need(size*1.5);page.drawText(line,{x:54,y,size,font,color});y-=size*1.5;}}y-=6;
 };
 const picture=async(data:string,height:number)=>{need(height+20);const image=await pdf.embedPng(bytes(await png(data))),scale=Math.min(487/image.width,height/image.height);page.drawImage(image,{x:(595.28-image.width*scale)/2,y:y-height,width:image.width*scale,height:image.height*scale});y-=height+20;};
 text('Merlin Life Care',14,bold,green);text('Flock dose calculation',13);await picture(assets.primary,190);text(p.product.name,26,bold);text(p.mixing,22,bold,green);text('For '+p.cycle+' / '+p.waterSource+' water');
 for(const [label,value] of p.inputs) text(label+': '+value);
 text('Administration',16,bold);text(p.regimen);text(p.administration);text(p.packs);
 if(p.companion){need(250);text('Companion guidance',16,bold);await picture(assets.companion!,130);text(p.companion.product.name,22,bold);if(p.companion.dose)text(p.companion.dose+' for '+p.cycle,18,bold,green);if(p.companion.protocol)text(p.companion.protocol);if(p.companion.indication)text(p.companion.indication);}
 text('Daily comparison',16,bold);text(p.dailyDose+' per '+p.dailyWater+' water / 24 hours');text(p.guidance,10);
 for(const [index,item] of pdf.getPages().entries())item.drawText(String(index+1)+' / '+pdf.getPageCount(),{x:520,y:28,size:9,font:regular,color:ink});
 pdf.setTitle('Merlin dose calculation — '+p.product.name);pdf.setCreator('Merlin Life Care');return 'data:application/pdf;base64,'+await pdf.saveAsBase64();
}
export async function createWebDoseImage(p:ResultPresentation):Promise<{uri:string;width:number;height:number}> {
 const html=await doseSheetHtml(p);const frame=document.createElement('iframe');frame.style.cssText='position:fixed;left:-10000px;top:0;width:540px;height:100px;border:0';document.body.appendChild(frame);
 try {const doc=frame.contentDocument!;doc.open();doc.write(html);doc.close();await doc.fonts.ready;await Promise.all(Array.from(doc.images).map(img=>img.decode().catch(()=>{})));
 const height=Math.max(doc.documentElement.scrollHeight,doc.body.scrollHeight),markup=new XMLSerializer().serializeToString(doc.documentElement);
 const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="540" height="${height}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`);await image.decode();
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=height*2;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image export is unavailable.');ctx.scale(2,2);ctx.drawImage(image,0,0);return {uri:canvas.toDataURL('image/png'),width:canvas.width,height:canvas.height};
 } finally {frame.remove();}
}
