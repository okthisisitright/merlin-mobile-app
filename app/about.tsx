import React from 'react';
import { Redirect } from 'expo-router';

export default function LegacyAboutRoute() {
  return <Redirect href="/(tabs)/about-us" />;
}
