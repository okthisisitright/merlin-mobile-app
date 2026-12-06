import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MotionPressable } from './MotionPressable';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { refinedColors as colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
export function Expandable({title, children, initialOpen = false}: {title: string; children: React.ReactNode; initialOpen?: boolean}) {
  const [open,setOpen] = useState(initialOpen), [height,setHeight] = useState(0);
  const reduced = useReducedMotion(), progress = useSharedValue(initialOpen ? 1 : 0), size = useSharedValue(0);
  useEffect(() => { progress.set(withTiming(open ? 1 : 0,{duration:reduced ? 0 : 180})); size.set(withTiming(open ? height : 0,{duration:reduced ? 0 : 200})); },[open,height,reduced,progress,size]);
  const body = useAnimatedStyle(() => ({height:size.get(),opacity:progress.get()}));
  const arrow = useAnimatedStyle(() => ({transform:[{rotate:`${progress.get()*180}deg`}]}));
  return <View style={styles.section}>
    <MotionPressable onPress={() => setOpen(value=>!value)} accessibilityState={{expanded:open}} style={styles.heading}>
      <Text style={styles.title}>{title}</Text><Animated.View style={arrow}><MaterialCommunityIcons name="chevron-down" size={22} color={colors.onSurface}/></Animated.View>
    </MotionPressable>
    <Animated.View style={[styles.clip,body]} aria-hidden={!open} accessibilityElementsHidden={!open} importantForAccessibility={open?'auto':'no-hide-descendants'}>
      <View style={styles.measure} onLayout={event=>setHeight(Math.ceil(event.nativeEvent.layout.height))}>{children}</View>
    </Animated.View>
  </View>;
}
const styles=StyleSheet.create({section:{borderTopWidth:1,borderTopColor:colors.border},heading:{minHeight:60,paddingVertical:14,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},title:{...typography.labelLg,color:colors.onSurface,flex:1,minWidth:0},clip:{overflow:'hidden'},measure:{position:'absolute',left:0,right:0,top:0,paddingBottom:20}});
