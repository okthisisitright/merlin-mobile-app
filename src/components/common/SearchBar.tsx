import React from 'react';
import {
  Keyboard,
  View,
  TextInput,
  StyleSheet,
  Pressable,
  ViewStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  onFilterPress?: () => void;
  showFilterButton?: boolean;
  isFilterActive?: boolean;
  style?: ViewStyle;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search medicines, diseases, indications...',
  onClear,
  onFilterPress,
  showFilterButton = false,
  isFilterActive = false,
  style,
}) => {
  const handleClear = () => {
    onChangeText('');
    if (onClear) onClear();
  };

  return (
    <View style={[styles.containerRow, style]}>
      <View style={styles.inputContainer}>
        <MaterialIcons
          name="search"
          size={20}
          color={colors.onSurfaceVariant}
          style={styles.searchIcon}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.outline}
          style={styles.input}
          returnKeyType="search"
          blurOnSubmit
          onSubmitEditing={() => Keyboard.dismiss()}
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Search input"
        />

        {value.length > 0 ? (
          <Pressable
            onPress={handleClear}
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
            hitSlop={8}
            accessibilityLabel="Clear search text"
            accessibilityRole="button"
          >
            <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
          </Pressable>
        ) : null}
      </View>

      {showFilterButton && onFilterPress ? (
        <Pressable
          onPress={onFilterPress}
          style={({ pressed }) => [
            styles.filterButton,
            pressed && styles.pressed,
            isFilterActive && styles.activeFilterButton,
          ]}
          accessibilityLabel="Filter options"
          accessibilityRole="button"
        >
          <MaterialIcons
            name="tune"
            size={20}
            color={isFilterActive ? colors.onPrimary : colors.brandOlive}
          />
          {isFilterActive ? <View style={styles.filterDot} /> : null}
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  containerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputContainer: {
    flex: 1,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: '100%',
    ...typography.bodyMd,
    color: colors.onSurface,
    paddingVertical: 0,
  },
  clearButton: {
    padding: 4,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainer,
  },
  filterButton: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeFilterButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primaryFixed,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
});
