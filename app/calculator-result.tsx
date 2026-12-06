import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Image, Modal, Platform, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { captureRef } from 'react-native-view-shot';
import { AppHeader } from '../src/components/common/AppHeader';
import { MotionPressable as Pressable } from '../src/components/common/MotionPressable';
import { Expandable } from '../src/components/common/Expandable';
import { DoseSheet } from '../src/components/calculator/DoseSheet';
import { companyInfo } from '../src/data/company';
import { calculateMedicineDosage } from '../src/services/calculatorEngine';
import { buildResultPresentation, buildResultWhatsApp } from '../src/services/resultPresentation';
import { exportDosePdf, exportDoseWebImage, shareDoseFile } from '../src/services/doseSheetExport';
import { linkingService } from '../src/services/linkingService';
import { BirdCategory } from '../src/types/calculator';
import { refinedColors as c } from '../src/theme/colors';
import { typography } from '../src/theme/typography';
import { useCalculatorDispatch } from '../src/state/CalculatorSessionProvider';

export default function CalculatorResultScreen() {
  const router=useRouter(), insets=useSafeAreaInsets(), dispatch=useCalculatorDispatch();
  const params=useLocalSearchParams<{problemId?:string;birdCategory?:string;flockCount?:string;avgWeightKg?:string;durationHours?:string;manualWaterLitres?:string}>();
  const result=useMemo(()=>calculateMedicineDosage({problemId:params.problemId??'',birdCategory:(params.birdCategory as BirdCategory)??'Broiler',flockCount:Number(params.flockCount),avgWeightKg:Number(params.avgWeightKg),durationHours:params.durationHours?Number(params.durationHours):24,manualWaterLitres:params.manualWaterLitres?Number(params.manualWaterLitres):undefined}),[params.problemId,params.birdCategory,params.flockCount,params.avgWeightKg,params.durationHours,params.manualWaterLitres]);
  const p=useMemo(()=>result?buildResultPresentation(result):null,[result]);
  const [shareOpen,setShareOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[capture,setCapture]=useState(false),[images,setImages]=useState(0),[sheetHeight,setSheetHeight]=useState(0);
  const sheet=useRef<React.ElementRef<typeof View>>(null),exportLock=useRef(false);
  const viewport=useWindowDimensions();
  const [exportPreview,setExportPreview]=useState<{uri:string;format:'image'|'pdf';width?:number;height?:number}|null>(null);
  useEffect(()=>{
    if(!capture||!p||images<(p.companion?2:1)||!sheetHeight)return;
    let active=true;
    const frame=requestAnimationFrame(()=>{captureRef(sheet,{format:'png',result:'tmpfile',width:1080,height:Math.round(sheetHeight*3)}).then(uri=>shareDoseFile(uri,'image')).catch(reason=>{if(active)setError(reason instanceof Error?reason.message:'Could not share the image.');}).finally(()=>{exportLock.current=false;if(active){setBusy(false);setCapture(false);}});});
    return ()=>{active=false;cancelAnimationFrame(frame);};
  },[capture,images,p,sheetHeight]);
  const share=async(format:'image'|'pdf')=>{
    if(exportLock.current||!p)return;exportLock.current=true;setShareOpen(false);setError('');setBusy(true);
    if(format==='image'&&Platform.OS!=='web'){setImages(0);setSheetHeight(0);setCapture(true);return;}
    try{if(format==='pdf'){const uri=await exportDosePdf(p);if(uri)setExportPreview({uri,format});}else{const file=await exportDoseWebImage(p);setExportPreview({...file,format});}}catch(reason){setError(reason instanceof Error?reason.message:'Could not export this calculation.');}finally{exportLock.current=false;setBusy(false);}
  };
  if(!p)return <View style={s.screen}><AppHeader tone="refined" showBack title="Dose result"/><View style={s.empty}><Text style={s.title}>This result could not be calculated.</Text><Pressable onPress={()=>router.replace('/(tabs)/calculator')} style={s.primary}><Text style={s.primaryText}>Return to calculator</Text></Pressable></View></View>;
  const askVet=()=>linkingService.openWhatsApp(companyInfo.technicalDeskWhatsApp,buildResultWhatsApp(p));
  return <View style={s.screen}>
    <AppHeader tone="refined" showBack title="Dose result"/>
    <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <Pressable onPress={()=>router.push({pathname:'/products/[slug]',params:{slug:p.product.slug}})} style={s.product} accessibilityLabel={`View ${p.product.name} details`}>
        <Image source={p.product.image} style={[s.productImage,viewport.height<760&&s.productImageCompact]} resizeMode="contain" accessibilityLabel={p.product.name}/>
        <View style={s.productNameRow}><Text style={s.title}>{p.product.name}</Text><MaterialCommunityIcons name="arrow-top-right" size={23} color={c.primary}/></View>
      </Pressable>
      <View style={s.mixing}>
        <Text style={s.mixText}>Mix</Text><Text style={s.dose} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75}>{p.dose}</Text><Text style={s.mixText}>into {p.water} water</Text><Text style={s.cycle}>For your {p.cycle.replace(' hours', '-hour')} cycle</Text>
        <Text style={s.waterSource}>{p.waterSource} water intake</Text>
      </View>
      <View style={s.section}><Text style={s.heading}>{p.packs}</Text><Text style={s.body}>Required for this cycle</Text></View>
      <View style={s.section}><Text style={s.heading}>Administration</Text><Text style={s.body}>{p.regimen}</Text><Text style={s.body}>{p.administration}</Text></View>
      {p.companion?<View style={s.companion}>
        <Text style={s.heading}>Companion guidance</Text>
        <Pressable style={s.companionProduct} onPress={()=>router.push({pathname:'/products/[slug]',params:{slug:p.companion!.product.slug}})} accessibilityLabel={`View ${p.companion.product.name} details`}>
          <Image source={p.companion.product.image} style={s.companionImage} resizeMode="contain"/>
          <View style={{flex:1,minWidth:0}}><Text style={s.companionName}>{p.companion.product.name}</Text>{p.companion.dose?<Text style={s.companionDose}>{p.companion.dose}</Text>:null}<Text style={s.body}>For {p.cycle}</Text></View>
        </Pressable>
        {p.companion.protocol?<Text style={s.body}>{p.companion.protocol}</Text>:null}
        {p.companion.indication?<Expandable title="When this companion applies"><Text style={s.body}>{p.companion.indication}</Text></Expandable>:null}
      </View>:null}
      <Expandable title="Daily comparison"><Text style={s.heading}>{p.dailyDose}</Text><Text style={s.body}>Per {p.dailyWater} water over 24 hours</Text></Expandable>
      <Expandable title="Calculation inputs">{p.inputs.map(([label,value])=><View key={label} style={s.inputRow}><Text style={s.inputLabel}>{label}</Text><Text style={s.inputValue}>{value}</Text></View>)}</Expandable>
      <Text style={s.note}>{p.guidance}</Text>
      <View style={s.secondaryActions}><Pressable onPress={()=>router.back()} style={s.secondary}><Text style={s.link}>Recalculate</Text></Pressable><Pressable onPress={()=>{dispatch({type:'reset'});router.replace('/(tabs)/calculator');}} style={s.secondary}><Text style={s.link}>Start over</Text></Pressable></View>
    </ScrollView>
    <View style={[s.footer,{paddingBottom:Math.max(insets.bottom,14)}]}>
      {error?<Text style={s.error} accessibilityLiveRegion="polite">{error}</Text>:null}
      <View style={s.footerRow}><Pressable onPress={askVet} style={[s.primary,{flex:1}]}><MaterialCommunityIcons name="whatsapp" size={22} color="#FFFFFF"/><Text style={s.primaryText}>Ask a vet</Text></Pressable><Pressable disabled={busy} onPress={()=>setShareOpen(true)} style={s.share} accessibilityLabel="Share dose calculation">{busy?<ActivityIndicator color={c.primary}/>:<MaterialCommunityIcons name="export-variant" size={22} color={c.primary}/>}<Text style={s.link}>{busy?'Preparing':'Share'}</Text></Pressable></View>
    </View>
    <Modal visible={shareOpen} transparent animationType="fade" onRequestClose={()=>setShareOpen(false)}><View style={s.scrim}><Pressable style={StyleSheet.absoluteFill} onPress={()=>setShareOpen(false)} accessibilityLabel="Close share options"/><View style={[s.shareSheet,{paddingBottom:Math.max(insets.bottom,20)}]}><Text style={s.heading}>Share calculation</Text><Pressable onPress={()=>share('image')} style={s.shareOption}><MaterialCommunityIcons name="image-outline" size={24} color={c.primary}/><Text style={s.link}>Image</Text></Pressable><Pressable onPress={()=>share('pdf')} style={s.shareOption}><MaterialCommunityIcons name="file-pdf-box" size={24} color={c.primary}/><Text style={s.link}>PDF</Text></Pressable></View></View></Modal>
    <Modal visible={!!exportPreview} animationType="fade" onRequestClose={()=>setExportPreview(null)}><View style={{flex:1,backgroundColor:c.background,paddingTop:insets.top}}><View style={{padding:18,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={s.heading}>Dose {exportPreview?.format==='pdf'?'PDF':'image'}</Text><Pressable onPress={()=>setExportPreview(null)} accessibilityLabel="Close export preview" style={{padding:10}}><MaterialCommunityIcons name="close" size={24} color={c.primary}/></Pressable></View>
      {Platform.OS==='web'&&exportPreview?<View style={{paddingHorizontal:22,paddingBottom:18}}><a aria-label={`Download dose ${exportPreview.format}`} download={`Merlin-dose-calculation.${exportPreview.format==='image'?'png':'pdf'}`} href={exportPreview.uri} style={{fontFamily:'GoogleSans_600SemiBold',color:'#24633F',fontSize:16}}>Download {exportPreview.format==='pdf'?'PDF':'image'}</a></View>:null}
      {exportPreview?.format==='image'?<ScrollView><Image source={{uri:exportPreview.uri}} style={{width:viewport.width,height:viewport.width*(exportPreview.height??1)/(exportPreview.width??1)}} resizeMode="contain" accessibilityLabel="Shareable dose calculation"/></ScrollView>:Platform.OS==='web'&&exportPreview?<iframe title="Dose PDF preview" src={exportPreview.uri} style={{flex:1,width:'100%',border:0}}/>:null}
    </View></Modal>
    {capture?<View pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.capture}><View ref={sheet} collapsable={false} onLayout={e=>setSheetHeight(e.nativeEvent.layout.height)}><DoseSheet presentation={p} onImageLoad={()=>setImages(value=>value+1)}/></View></View>:null}
  </View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:c.background},empty:{padding:22,gap:24},content:{paddingHorizontal:22,paddingTop:10,paddingBottom:24},product:{backgroundColor:c.surfaceBright,borderRadius:28,padding:22},productImage:{width:'100%',height:210},productImageCompact:{height:176},productNameRow:{flexDirection:'row',alignItems:'center',gap:16,marginTop:18},title:{...typography.headlineLg,color:c.graphite,flex:1},mixing:{paddingVertical:24},dose:{...typography.headlineXl,fontSize:42,lineHeight:50,color:c.primary},mixText:{...typography.headlineMd,color:c.graphite,marginTop:4},cycle:{...typography.bodyLg,color:c.graphite,marginTop:14},waterSource:{...typography.bodySm,color:c.onSurfaceVariant,marginTop:4},section:{paddingVertical:22,borderTopWidth:1,borderTopColor:c.border},heading:{...typography.headlineSm,color:c.graphite},body:{...typography.bodyMd,color:c.onSurfaceVariant,marginTop:8},companion:{padding:20,backgroundColor:'#FFFFFF',borderRadius:24,marginBottom:24},companionProduct:{flexDirection:'row',alignItems:'center',gap:16,marginVertical:16},companionImage:{width:92,height:128},companionName:{...typography.headlineMd,color:c.graphite},companionDose:{...typography.headlineMd,color:c.primary,marginTop:8},inputRow:{flexDirection:'row',gap:16,paddingVertical:8},inputLabel:{...typography.bodySm,color:c.onSurfaceVariant,width:96},inputValue:{...typography.bodyMd,color:c.graphite,flex:1},note:{...typography.bodySm,color:c.onSurfaceVariant,marginTop:20},secondaryActions:{flexDirection:'row',gap:12,marginTop:14},secondary:{minHeight:48,paddingVertical:12,paddingHorizontal:16,borderRadius:999,borderWidth:1,borderColor:c.border,backgroundColor:c.surfaceBright,alignItems:'center',justifyContent:'center',flex:1},link:{...typography.labelLg,color:c.primary},footer:{backgroundColor:'#FFFFFF',paddingHorizontal:22,paddingTop:12,borderTopWidth:1,borderTopColor:c.border},footerRow:{flexDirection:'row',gap:12},primary:{minHeight:58,borderRadius:18,backgroundColor:'#24633F',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:10,paddingHorizontal:20,paddingVertical:14},primaryText:{...typography.headlineSm,color:'#FFFFFF'},share:{minWidth:88,minHeight:58,borderRadius:18,backgroundColor:c.surfaceContainerLow,alignItems:'center',justifyContent:'center',paddingHorizontal:10,paddingVertical:8,gap:2},error:{...typography.bodySm,color:c.error,marginBottom:10},scrim:{flex:1,backgroundColor:c.overlayDark,justifyContent:'flex-end'},shareSheet:{backgroundColor:'#FFFFFF',borderTopLeftRadius:28,borderTopRightRadius:28,padding:24},shareOption:{minHeight:60,flexDirection:'row',alignItems:'center',gap:14,marginTop:12},capture:{position:'absolute',left:-10000,top:0,width:360}});
