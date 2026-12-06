import React from 'react';
import { Tabs } from 'expo-router';
import { SculptedTabBar } from '../../src/components/navigation/SculptedTabBar';
export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <SculptedTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'none',
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="products" options={{ title: 'Products' }} />
      <Tabs.Screen name="calculator" options={{ title: 'Calculator' }} />
      <Tabs.Screen name="about-us" options={{ title: 'About' }} />
    </Tabs>
  );
}
