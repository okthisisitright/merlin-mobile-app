import React from 'react';
import { Redirect } from 'expo-router';

export default function LegacyTeamRoute() {
  return <Redirect href="/(tabs)/about-us" />;
}
