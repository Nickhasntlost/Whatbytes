import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { AuthNavigator } from './src/presentation/navigation/AuthNavigator';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';
import { useAuthStore } from './src/presentation/store/authStore';

export default function App() {
  const user = useAuthStore((state) => state.user);
  const authResolved = useAuthStore((state) => state.authResolved);
  const initAuthListener = useAuthStore((state) => state.initAuthListener);

  useEffect(() => {
    return initAuthListener();
  }, [initAuthListener]);

  return (
    <PaperProvider
      settings={{
        icon: (props) => (
          <MaterialCommunityIcons
            name={props.name}
            size={props.size}
            color={props.color}
          />
        ),
      }}
    >
      <StatusBar style="auto" />
      {!authResolved ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <NavigationContainer>
          {user ? <AppNavigator /> : <AuthNavigator />}
        </NavigationContainer>
      )}
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
