import type { ResultPresentation } from './resultPresentation';
export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function buildDoseSheetHtml(p:ResultPresentation, assets:{primary:string;companion?:string;font:string;boldFont:string}) {
  const e=escapeHtml;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  @font-face{font-family:Google Sans;src:url('${assets.font}')}@font-face{font-family:Google Sans;font-weight:700;src:url('${assets.boldFont}')}
  *{box-sizing:border-box}body{font-family:'Google Sans',sans-serif;color:#252F34;background:white;margin:0;padding:36px;font-size:15px;line-height:1.55}h1{font-size:30px;line-height:1.2;margin:12px 0}h2{font-size:24px;line-height:1.3;margin:16px 0 8px}h3{font-size:17px;margin:20px 0 8px}.brand{color:#24633F;font-weight:700}.image{width:100%;height:220px;object-fit:contain;margin:16px 0}.dose{font-size:26px;font-weight:700;line-height:1.3;color:#24633F}.block{border-top:1px solid #DDE2E4;margin-top:24px;padding-top:16px}p{margin:10px 0}table{width:100%;border-collapse:collapse}td{padding:7px 0;vertical-align:top}td:first-child{width:32%;color:#596367;padding-right:16px}.note{font-size:13px;color:#596367}.product{break-inside:avoid}img{max-width:100%}@page{size:A4;margin:16mm}@media print{body{padding:0}.block{break-inside:avoid}}
  </style></head><body><div class="brand">Merlin Life Care</div><h3>Flock dose calculation</h3>
  <div class="product"><img class="image" src="${assets.primary}" alt="${e(p.product.name)}"><h1>${e(p.product.name)}</h1><p class="dose">${e(p.mixing)}</p><p>For ${e(p.cycle)} · ${e(p.waterSource)} water</p></div>
  <div class="block"><table>${p.inputs.map(([label,value])=>`<tr><td>${e(label)}</td><td>${e(value)}</td></tr>`).join('')}</table></div>
  <h3>Administration</h3><p>${e(p.regimen)}</p><p>${e(p.administration)}</p><p>${e(p.packs)}</p>
  ${p.companion?`<div class="block"><h3>Companion guidance</h3><img class="image" src="${assets.companion??''}" alt="${e(p.companion.product.name)}"><h2>${e(p.companion.product.name)}</h2>${p.companion.dose?`<p class="dose">${e(p.companion.dose)} for ${e(p.cycle)}</p>`:''}<p>${e(p.companion.protocol??'')}</p><p>${e(p.companion.indication??'')}</p></div>`:''}
  <div class="block"><h3>Daily comparison</h3><p>${e(p.dailyDose)} per ${e(p.dailyWater)} water / 24 hours</p><p class="note">${e(p.guidance)}</p></div></body></html>`;
}
