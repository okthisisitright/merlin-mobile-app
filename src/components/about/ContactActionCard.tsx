import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { companyInfo } from '../../data/company';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { linkingService } from '../../services/linkingService';
import { useHaptics } from '../../hooks/useHaptics';

export const ContactActionCard: React.FC = () => {
  const { triggerLight } = useHaptics();

  const run = (action: () => void) => {
    triggerLight();
    action();
  };

  return (
    <View style={[styles.card, shadows.elevated]}>
      <View style={styles.iconBox}>
        <MaterialIcons name="support-agent" size={30} color={colors.primaryFixedDim} />
      </View>
      <Text style={styles.title}>Need poultry advice?</Text>
      <Text style={styles.copy}>Call the Merlin office or message Dr. Ashar for field support.</Text>

      <View style={styles.primaryActions}>
        <Pressable
          onPress={() => run(() => linkingService.openPhone(companyInfo.officialLandline))}
          style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Call Merlin head office"
        >
          <MaterialIcons name="call" size={20} color={colors.onPrimary} />
          <Text style={styles.outlineButtonText}>Call office</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            run(() =>
              linkingService.openWhatsApp(
                companyInfo.technicalDeskWhatsApp,
                'Assalam-o-Alaikum Merlin Life Care, I need guidance for my poultry flock.'
              )
            )
          }
          style={({ pressed }) => [styles.whatsappButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Message Dr. Ashar on WhatsApp"
        >
          <MaterialIcons name="chat" size={20} color={colors.onPrimary} />
          <Text style={styles.whatsappButtonText}>WhatsApp vet</Text>
        </Pressable>
      </View>

      <View style={styles.secondaryActions}>
        <Pressable
          onPress={() => run(() => linkingService.openEmail(companyInfo.officialEmail, 'Merlin Life Care inquiry'))}
          style={({ pressed }) => [styles.textButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Email Merlin Life Care"
        >
          <MaterialIcons name="mail-outline" size={20} color={colors.primaryFixedDim} />
          <Text style={styles.textButtonLabel}>Email</Text>
        </Pressable>
        <Pressable
          onPress={() => run(() => linkingService.openWebUrl(companyInfo.websiteUrl))}
          style={({ pressed }) => [styles.textButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Visit Merlin Life Care website"
        >
          <MaterialIcons name="public" size={20} color={colors.primaryFixedDim} />
          <Text style={styles.textButtonLabel}>Website</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.inverseSurface,
    borderRadius: radius.xxl,
    padding: 24,
    overflow: 'hidden',
    marginBottom: 16,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 18,
  },
  title: {
    ...typography.headlineMd,
    color: colors.inverseOnSurface,
  },
  copy: {
    ...typography.bodyMd,
    color: '#C8D6E5',
    marginTop: 7,
    maxWidth: 300,
  },
  primaryActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  outlineButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  outlineButtonText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  whatsappButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  whatsappButtonText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 18,
  },
  textButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  textButtonLabel: {
    ...typography.labelMd,
    color: colors.inverseOnSurface,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
