import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { isValidEmail, isValidPassword } from '../../core/utils/validators';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';
import { AuthStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { ErrorText } from '../components/ErrorText';
import { FadeInView } from '../components/FadeInView';
import { FormField } from '../components/FormField';
import { ScalePressable } from '../components/ScalePressable';
import { SquigglyUnderline, SunArrowDoodle } from '../components/Doodles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const handleLogin = async () => {
    clearError();
    if (!isValidEmail(email)) {
      setValidationError('Enter a valid email address.');
      return;
    }
    if (!isValidPassword(password)) {
      setValidationError('Password must be at least 6 characters.');
      return;
    }
    setValidationError(null);
    await login(email, password);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <FadeInView offsetY={10}>
            <View style={styles.doodleRow}>
              <View style={styles.doodleNoteWrap}>
                <Text style={styles.doodleText}>Small steps,</Text>
                <Text style={[styles.doodleText, styles.doodleIndent]}>big results</Text>
              </View>
              <SunArrowDoodle />
            </View>

            <View style={styles.header}>
              <Text style={styles.heading}>Welcome back.</Text>
              <Text style={styles.subtitle}>
                Build what you love. One step at a time.
              </Text>
            </View>
          </FadeInView>

          <FadeInView delay={60} offsetY={12}>
            <View style={styles.form}>
              <FormField
                label="Email address"
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <View style={styles.passwordGroup}>
                <FormField
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  secureTextEntry
                  showPasswordToggle
                  autoCapitalize="none"
                />
                <ErrorText message={validationError ?? error} />
              </View>

              <ScalePressable
                accessibilityRole="button"
                accessibilityLabel="Sign in"
                pressedScale={0.975}
                onPress={handleLogin}
                disabled={loading}
                style={[
                  styles.primaryButton,
                  loading && styles.primaryButtonPressed,
                ]}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={appColors.onPrimary} />
                ) : (
                  <>
                    <Text style={styles.primaryButtonText}>Sign in</Text>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={18}
                      color={appColors.onPrimary}
                    />
                  </>
                )}
              </ScalePressable>
            </View>
          </FadeInView>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don’t have an account?</Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => navigation.navigate('Register')}
              style={styles.footerLinkWrap}
            >
              <Text style={styles.footerLink}>Create an account</Text>
              <View style={styles.underlineWrap}>
                <SquigglyUnderline width={108} />
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: appSpacing.gutterXl,
    paddingTop: 48,
    paddingBottom: appSpacing.gutterXl,
  },
  doodleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: appSpacing.gutterSm,
    marginBottom: appSpacing.gutterLg,
  },
  doodleNoteWrap: {
    transform: [{ rotate: '-3deg' }],
  },
  doodleText: {
    ...appTypography.handwrittenMd,
    color: appColors.muted,
  },
  doodleIndent: {
    paddingLeft: 16,
  },
  header: {
    marginBottom: appSpacing.gutterXl,
  },
  heading: {
    ...appTypography.headlineLg,
    color: appColors.text,
    marginBottom: appSpacing.gutterXs,
  },
  subtitle: {
    ...appTypography.bodyMd,
    color: appColors.muted,
  },
  form: {
    gap: appSpacing.gutterLg,
  },
  passwordGroup: {
    gap: appSpacing.gutterXs,
  },
  primaryButton: {
    marginTop: appSpacing.gutterXs,
    width: '100%',
    height: 46,
    borderRadius: appRadius.md,
    backgroundColor: appColors.primaryButton,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: appSpacing.gutterSm,
  },
  primaryButtonPressed: {
    opacity: 0.9,
  },
  primaryButtonText: {
    ...appTypography.labelLg,
    color: appColors.onPrimary,
  },
  footer: {
    marginTop: appSpacing.gutterXl,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  footerText: {
    ...appTypography.bodySm,
    color: appColors.muted,
  },
  footerLinkWrap: {
    marginLeft: 4,
    paddingBottom: 4,
  },
  footerLink: {
    ...appTypography.labelSm,
    fontFamily: 'Inter_600SemiBold',
    color: appColors.text,
  },
  underlineWrap: {
    marginTop: 1,
  },
});
