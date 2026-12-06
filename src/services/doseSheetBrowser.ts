import type { ResultPresentation } from './resultPresentation';
export async function createWebDosePdf(_p:ResultPresentation):Promise<string> {throw new Error('Web PDF export is unavailable on this platform.');}
export async function createWebDoseImage(_p:ResultPresentation):Promise<{uri:string;width:number;height:number}> {throw new Error('Web image export is unavailable on this platform.');}
