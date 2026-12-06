import React, { useState } from 'react';
import {
  Keyboard,
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';

interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
  containerStyle?: ViewStyle;
  required?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  helperText,
  containerStyle,
  required = false,
  ...inputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {required ? <Text style={styles.requiredMark}>*</Text> : null}
      </View>

      <TextInput
        returnKeyType={
          inputProps.multiline
            ? 'default'
            : (inputProps.returnKeyType ?? 'done')
        }
        blurOnSubmit={
          inputProps.multiline ? false : (inputProps.blurOnSubmit ?? true)
        }
        onSubmitEditing={(e) => {
          if (!inputProps.multiline) {
            Keyboard.dismiss();
          }
          inputProps.onSubmitEditing?.(e);
        }}
        {...inputProps}
        onFocus={(e) => {
          setIsFocused(true);
          inputProps.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          inputProps.onBlur?.(e);
        }}
        placeholderTextColor={colors.outline}
        style={[
          styles.input,
          inputProps.multiline ? styles.multilineInput : null,
          isFocused && styles.focusedInput,
          !!error && styles.errorInput,
          inputProps.style,
        ]}
      />

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  requiredMark: {
    ...typography.labelMd,
    color: colors.error,
    marginLeft: 3,
  },
  input: {
    minHeight: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  multilineInput: {
    minHeight: 96,
    paddingTop: 12,
    paddingBottom: 12,
    textAlignVertical: 'top',
  },
  focusedInput: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceContainerLowest,
  },
  errorInput: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.bodySm,
    color: colors.error,
    marginTop: 4,
  },
  helperText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
});
