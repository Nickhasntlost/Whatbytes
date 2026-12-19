import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Caveat_500Medium } from '@expo-google-fonts/caveat';

import { AuthNavigator } from './src/presentation/navigation/AuthNavigator';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';
import { useAuthStore } from './src/presentation/store/authStore';
import { appTheme } from './src/presentation/theme';

export default function App() {
  const user = useAuthStore((state) => state.user);
  const authResolved = useAuthStore((state) => state.authResolved);
  const initAuthListener = useAuthStore((state) => state.initAuthListener);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Caveat_500Medium,
  });

  useEffect(() => {
    return initAuthListener();
  }, [initAuthListener]);

  if (!fontsLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <PaperProvider
      theme={appTheme}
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
      <StatusBar style="dark" />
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
