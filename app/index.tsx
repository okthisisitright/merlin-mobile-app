import React, { useEffect } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
export default function LaunchScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  useEffect(() => { router.replace('/(tabs)/home'); }, [router]);
  return <View style={styles.screen}><Image source={require('../assets/imgs/merlin_logo.webp')} resizeMode="contain" accessibilityLabel="Merlin Life Care" style={{ width: Math.min(width - 64, 268), height: 76 }}/></View>;
}
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' } });
