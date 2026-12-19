import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';

import { appColors, appRadius, appSpacing, appTypography } from '../theme';
import { UserAvatar } from './UserAvatar';

interface AppHeaderProps {
  email: string | null | undefined;
  onProfilePress?: () => void;
  onLogout?: () => void;
}

export function AppHeader({ email, onProfilePress, onLogout }: AppHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        disabled={!onProfilePress}
        onPress={onProfilePress}
        hitSlop={8}
        style={({ pressed }) => [
          styles.avatarButton,
          pressed && onProfilePress && styles.avatarPressed,
        ]}
      >
        <UserAvatar email={email} size={32} />
      </Pressable>

      {onLogout ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Logout"
          onPress={onLogout}
          style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons name="logout" size={18} color={appColors.text} />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: appSpacing.gutterXl,
    paddingTop: appSpacing.gutterLg,
    paddingBottom: appSpacing.gutterMd,
    borderBottomWidth: 1,
    borderBottomColor: appColors.borderVariant,
  },
  avatarButton: {
    borderRadius: 16,
  },
  avatarPressed: {
    opacity: 0.8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: appSpacing.gutterXs,
    paddingHorizontal: appSpacing.gutterSm,
    paddingVertical: appSpacing.gutterXs,
    borderRadius: appRadius.sm,
  },
  pressed: {
    backgroundColor: appColors.cardLow,
  },
  logoutText: {
    ...appTypography.labelMd,
    color: appColors.text,
  },
});
