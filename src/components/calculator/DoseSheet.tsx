import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { ResultPresentation } from '../../services/resultPresentation';
import { typography } from '../../theme/typography';
import { refinedColors as c } from '../../theme/colors';
export function DoseSheet({presentation:p,onImageLoad}: {presentation:ResultPresentation;onImageLoad?:()=>void}) {
  return <View style={s.sheet}>
    <Text style={s.brand}>Merlin Life Care</Text><Text style={s.title}>Flock dose calculation</Text>
    <Image source={p.product.image} style={s.image} resizeMode="contain" onLoadEnd={onImageLoad}/>
    <Text style={s.name}>{p.product.name}</Text><Text style={s.mix}>{p.mixing}</Text><Text style={s.body}>For {p.cycle} · {p.waterSource} water</Text>
    <View style={s.block}>{p.inputs.map(([label,value])=><View key={label} style={s.row}><Text style={s.label}>{label}</Text><Text style={s.value}>{value}</Text></View>)}</View>
    <Text style={s.heading}>Administration</Text><Text style={s.body}>{p.regimen}</Text><Text style={s.body}>{p.administration}</Text><Text style={s.body}>{p.packs}</Text>
    {p.companion?<View style={s.block}><Text style={s.heading}>Companion guidance</Text><Image source={p.companion.product.image} style={s.companion} resizeMode="contain" onLoadEnd={onImageLoad}/><Text style={s.name}>{p.companion.product.name}</Text>{p.companion.dose?<Text style={s.mix}>{p.companion.dose} for {p.cycle}</Text>:null}<Text style={s.body}>{p.companion.protocol}</Text><Text style={s.body}>{p.companion.indication}</Text></View>:null}
    <Text style={s.heading}>Daily comparison</Text><Text style={s.body}>{p.dailyDose} per {p.dailyWater} water / 24 hours</Text><Text style={s.note}>{p.guidance}</Text>
  </View>;
}
const s=StyleSheet.create({sheet:{backgroundColor:'#FFFFFF',padding:28,width:360},brand:{...typography.labelLg,color:c.primary},title:{...typography.headlineSm,color:c.graphite,marginTop:8},image:{height:200,width:'100%',marginVertical:20},name:{...typography.headlineLg,color:c.graphite},mix:{...typography.headlineMd,color:c.primary,marginTop:12},body:{...typography.bodyMd,color:c.onSurface,marginTop:10},block:{borderTopWidth:1,borderTopColor:c.border,marginTop:24,paddingTop:16},row:{flexDirection:'row',gap:12,paddingVertical:6},label:{...typography.bodySm,color:c.onSurfaceVariant,width:92},value:{...typography.bodySm,color:c.onSurface,flex:1},heading:{...typography.labelLg,color:c.graphite,marginTop:20},companion:{height:140,width:'100%',marginVertical:12},note:{...typography.bodySm,color:c.onSurfaceVariant,borderTopWidth:1,borderTopColor:c.border,marginTop:24,paddingTop:16}});
