import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CompositionItem } from '../../types/product';
import { refinedColors as colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export function CompositionTable({
  composition,
  note,
}: {
  composition: CompositionItem[];
  note?: string;
}) {
  return (
    <View style={styles.table}>
      {note ? (
        <View style={styles.noteBanner}>
          <Text style={styles.note}>{note}</Text>
        </View>
      ) : null}
      {composition.map((item, index) => (
        <View
          key={`${item.name}-${index}`}
          style={[
            styles.row,
            index === composition.length - 1 && styles.lastRow,
          ]}
        >
          <View style={styles.nameColumn}>
            <Text style={styles.name}>{item.name}</Text>
            {item.standard ? (
              <Text style={styles.standard}>{item.standard}</Text>
            ) : null}
          </View>
          <View style={styles.amountColumn}>
            <Text style={styles.amount}>{item.amount}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  table: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    overflow: 'hidden',
  },
  noteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: colors.surfaceContainerLow,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  note: {
    ...typography.monoSm,
    color: colors.onSurface,
    flex: 1,
  },
  row: {
    minHeight: 62,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  nameColumn: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  amountColumn: {
    maxWidth: '42%',
    flexShrink: 0,
    alignItems: 'flex-end',
  },
  name: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  standard: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  amount: {
    ...typography.monoSm,
    color: colors.primary,
    textAlign: 'right',
  },
});
