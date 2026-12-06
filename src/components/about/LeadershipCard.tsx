import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { TeamMember } from '../../types/team';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { linkingService } from '../../services/linkingService';
import { useHaptics } from '../../hooks/useHaptics';

interface LeadershipCardProps {
  member: TeamMember;
}

export const LeadershipCard: React.FC<LeadershipCardProps> = ({ member }) => {
  const { triggerLight } = useHaptics();

  const handleWhatsApp = () => {
    if (member.whatsapp) {
      triggerLight();
      linkingService.openWhatsApp(
        member.whatsapp,
        `Hello ${member.name}, I would like to consult with Merlin Life Care regarding poultry flock medication.`
      );
    }
  };

  const handleCall = () => {
    if (member.phone) {
      triggerLight();
      linkingService.openPhone(member.phone);
    }
  };

  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.headerRow}>
        <Image
          source={member.image}
          style={styles.avatar}
          resizeMode="cover"
          accessibilityLabel={member.name}
        />

        <View style={styles.headerInfo}>
          <Text style={styles.name}>{member.name}</Text>
          <Text style={styles.title}>{member.title}</Text>
          <Text style={styles.subtitle}>{member.subtitle}</Text>
        </View>
      </View>

      <Text style={styles.bio}>{member.bio}</Text>

      {member.isContactable ? (
        <View style={styles.contactContainer}>
          <View style={styles.actionsRow}>
            <Pressable
              onPress={handleCall}
              style={({ pressed }) => [
                styles.actionBtn,
                styles.callBtn,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Call ${member.name}`}
            >
              <MaterialIcons name="call" size={16} color={colors.primary} />
              <Text style={styles.callBtnText}>Call</Text>
            </Pressable>

            <Pressable
              onPress={handleWhatsApp}
              style={({ pressed }) => [
                styles.actionBtn,
                styles.whatsAppBtn,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`WhatsApp ${member.name}`}
            >
              <MaterialIcons name="chat" size={16} color={colors.onPrimary} />
              <Text style={styles.whatsAppBtnText}>WhatsApp</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.surfaceContainerLow,
    marginRight: 20,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    ...typography.headlineSm,
    fontSize: 19,
    color: colors.onSurface,
  },
  title: {
    ...typography.labelMd,
    color: colors.primary,
    marginTop: 3,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  bio: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainer,
  },
  contactContainer: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainer,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  callBtn: {
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
  },
  callBtnText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  whatsAppBtn: {
    backgroundColor: colors.primary,
  },
  whatsAppBtnText: {
    ...typography.labelMd,
    color: colors.onPrimary,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
});
