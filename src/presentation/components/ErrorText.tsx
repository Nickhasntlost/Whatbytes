import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';

import { appColors, appSpacing, appTypography } from '../theme';

interface ErrorTextProps {
  message: string | null;
}

export function ErrorText({ message }: ErrorTextProps) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="close" size={14} color={appColors.error} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: appSpacing.gutterXs,
    marginTop: 2,
  },
  text: {
    ...appTypography.bodySm,
    color: appColors.error,
    flexShrink: 1,
  },
});
