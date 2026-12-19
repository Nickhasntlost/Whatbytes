import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { useAuthStore } from '../store/authStore';
import { ErrorText } from '../components/ErrorText';

export function HomeScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Tasks</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <ErrorText message={error} />
      <Button mode="outlined" onPress={logout} loading={loading} disabled={loading}>
        Logout
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  email: {
    marginTop: 8,
    marginBottom: 24,
  },
});
