import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { appColors } from '../theme';

interface UserAvatarProps {
  email: string | null | undefined;
  size: number;
}

export function UserAvatar({ email, size }: UserAvatarProps) {
  const initial = (email?.trim().charAt(0) || 'A').toUpperCase();
  const fontSize = Math.round(size * 0.42);

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: appColors.cardContainer,
    borderWidth: 1,
    borderColor: appColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    fontFamily: 'Inter_700Bold',
    color: appColors.text,
  },
});
