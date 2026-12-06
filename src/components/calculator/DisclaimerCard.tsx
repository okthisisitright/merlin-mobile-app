import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';

export const DisclaimerCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <MaterialIcons
        name="info"
        size={22}
        color={colors.secondary}
        style={styles.icon}
      />
      <View style={styles.content}>
        <Text style={styles.title}>Use with veterinary guidance</Text>
        <Text style={styles.text}>
          This calculator provides a standard field dose. For severe outbreaks, contact Dr. Ashar or your attending veterinarian.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: radius.lg,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 16,
  },
  icon: {
    marginRight: 10,
    marginTop: 1,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.labelLg,
    fontSize: 15,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: 4,
  },
  text: {
    ...typography.bodySm,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
  },
});
