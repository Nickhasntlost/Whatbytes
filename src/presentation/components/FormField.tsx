import { useState } from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';

import { appColors, appRadius, appSpacing, appTypography } from '../theme';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
  numberOfLines?: number;
}

export function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  showPasswordToggle = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  multiline = false,
  numberOfLines = 1,
}: FormFieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const isHidden = secureTextEntry && !revealed;

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputBox,
          multiline && styles.multilineBox,
          focused && styles.inputFocused,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={appColors.muted}
          secureTextEntry={isHidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            styles.input,
            multiline && styles.multilineInput,
            showPasswordToggle && styles.inputWithIcon,
          ]}
        />
        {showPasswordToggle ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle password visibility"
            hitSlop={8}
            onPress={() => setRevealed((prev) => !prev)}
            style={styles.eyeButton}
          >
            <MaterialCommunityIcons
              name={revealed ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={appColors.muted}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: appSpacing.gutterXs,
  },
  label: {
    ...appTypography.labelMd,
    color: appColors.text,
  },
  inputBox: {
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    paddingHorizontal: appSpacing.gutterLg,
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
  },
  multilineBox: {
    minHeight: 92,
    alignItems: 'flex-start',
    paddingVertical: appSpacing.gutterMd,
  },
  inputFocused: {
    borderColor: appColors.primaryButton,
  },
  input: {
    flex: 1,
    ...appTypography.bodyMd,
    color: appColors.text,
    paddingVertical: appSpacing.gutterMd,
  },
  multilineInput: {
    paddingVertical: 0,
    textAlignVertical: 'top',
    minHeight: 68,
  },
  inputWithIcon: {
    paddingRight: appSpacing.gutterSm,
  },
  eyeButton: {
    padding: 4,
  },
});
