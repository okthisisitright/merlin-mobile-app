import React, { useCallback, useEffect, useState } from 'react';
import { Modal, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { MotionPressable } from './MotionPressable';
import { useReducedMotion } from '../../hooks/useReducedMotion';
export function ActionSheet({visible,onClose,children,label='Close sheet'}:{visible:boolean;onClose:()=>void;children:React.ReactNode;label?:string}) {
  const [mounted,setMounted]=useState(visible), height=useSharedValue(600), y=useSharedValue(600), start=useSharedValue(0);
  const reduced=useReducedMotion(), window=useWindowDimensions();
  const finish=useCallback(()=>setMounted(false),[]);
  if(visible && !mounted) setMounted(true);
  useEffect(()=>{if(visible)y.set(reduced?0:withSpring(0,{stiffness:360,damping:36,mass:0.8}));else if(mounted)y.set(withTiming(height.get(),{duration:reduced?0:160},done=>{if(done)runOnJS(finish)();}));},[visible,mounted,y,height,reduced,finish]);
  const drag=Gesture.Pan().activeOffsetY([-6,6]).onBegin(()=>start.set(y.get())).onUpdate(e=>y.set(Math.max(0,start.get()+e.translationY))).onEnd(e=>{if(y.get()+e.velocityY*0.12>height.get()*0.3)runOnJS(onClose)();else y.set(reduced?0:withSpring(0,{stiffness:360,damping:36,mass:0.8,velocity:e.velocityY}));});
  const sheet=useAnimatedStyle(()=>({transform:[{translateY:y.get()}]}));
  const backdrop=useAnimatedStyle(()=>({opacity:Math.max(0,1-y.get()/height.get())}));
  return <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose}><GestureHandlerRootView style={s.root}><Animated.View style={[StyleSheet.absoluteFill,s.backdrop,backdrop]}><MotionPressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel={label}/></Animated.View><Animated.View style={[s.sheet,{maxHeight:window.height*0.9},sheet]} onLayout={e=>{height.set(e.nativeEvent.layout.height);if(visible)y.set(reduced?0:withSpring(0,{stiffness:360,damping:36,mass:0.8}));}}><GestureDetector gesture={drag}><View style={s.handleArea} accessibilityLabel="Drag down to dismiss"><View style={s.handle}/></View></GestureDetector>{children}</Animated.View></GestureHandlerRootView></Modal>;
}
const s=StyleSheet.create({root:{flex:1,justifyContent:'flex-end'},backdrop:{backgroundColor:'rgba(19,32,20,0.45)'},sheet:{borderTopLeftRadius:28,borderTopRightRadius:28,backgroundColor:'#FFFFFF',paddingHorizontal:24,paddingBottom:24},handleArea:{height:32,alignItems:'center',justifyContent:'center'},handle:{width:36,height:4,borderRadius:2,backgroundColor:'#B8C1C4'}});
