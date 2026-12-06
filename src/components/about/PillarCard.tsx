import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';

interface PillarCardProps {
  number: string;
  title: string;
  description: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}

export const PillarCard: React.FC<PillarCardProps> = ({
  number,
  title,
  description,
  icon,
}) => {
  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <MaterialIcons name={icon} size={22} color={colors.primary} />
        </View>
        <View style={styles.titleCol}>
          <Text style={styles.pillarNumber}>PILLAR {number}</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  titleCol: {
    flex: 1,
  },
  pillarNumber: {
    ...typography.labelSm,
    color: colors.secondary,
    fontWeight: '700',
    fontSize: 13,
  },
  title: {
    ...typography.headlineSm,
    fontSize: 16,
    color: colors.onSurface,
    fontWeight: '700',
    marginTop: 1,
  },
  description: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
    fontSize: 13,
  },
});
