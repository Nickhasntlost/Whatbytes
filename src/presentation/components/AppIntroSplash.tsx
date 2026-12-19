import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Circle, Path } from 'react-native-svg';

import { appColors } from '../theme';

interface AppIntroSplashProps {
  ready: boolean;
  fontsLoaded: boolean;
  onFinish: () => void;
}

const easeOut = Easing.bezier(0.2, 0, 0, 1);
const MIN_DISPLAY_MS = 1350;

export function AppIntroSplash({
  ready,
  fontsLoaded,
  onFinish,
}: AppIntroSplashProps) {
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const sunScale = useRef(new Animated.Value(0.74)).current;
  const sunRotate = useRef(new Animated.Value(0)).current;
  const sunOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(10)).current;
  const lineScaleX = useRef(new Animated.Value(0)).current;
  const mountedAt = useRef(Date.now()).current;
  const dismissed = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(sunOpacity, {
        toValue: 1,
        duration: 520,
        easing: easeOut,
        useNativeDriver: true,
      }),
      Animated.timing(sunScale, {
        toValue: 1,
        duration: 680,
        easing: easeOut,
        useNativeDriver: true,
      }),
      Animated.timing(sunRotate, {
        toValue: 1,
        duration: 780,
        easing: easeOut,
        useNativeDriver: true,
      }),
    ]).start();
  }, [sunOpacity, sunRotate, sunScale]);

  useEffect(() => {
    if (!fontsLoaded) return;

    Animated.parallel([
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 480,
        delay: 260,
        easing: easeOut,
        useNativeDriver: true,
      }),
      Animated.timing(textTranslateY, {
        toValue: 0,
        duration: 480,
        delay: 260,
        easing: easeOut,
        useNativeDriver: true,
      }),
      Animated.timing(lineScaleX, {
        toValue: 1,
        duration: 580,
        delay: 360,
        easing: easeOut,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fontsLoaded, lineScaleX, textOpacity, textTranslateY]);

  useEffect(() => {
    if (!ready || dismissed.current) return;

    const triggerFadeOut = () => {
      if (dismissed.current) return;
      dismissed.current = true;
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 380,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) onFinish();
      });
    };

    const remaining = Math.max(0, MIN_DISPLAY_MS - (Date.now() - mountedAt));
    if (remaining === 0) {
      triggerFadeOut();
      return;
    }

    const waitTimer = setTimeout(triggerFadeOut, remaining);
    return () => clearTimeout(waitTimer);
  }, [containerOpacity, mountedAt, onFinish, ready]);

  const spin = sunRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['-22deg', '0deg'],
  });

  return (
    <Animated.View
      pointerEvents={ready ? 'none' : 'auto'}
      style={[StyleSheet.absoluteFill, styles.overlay, { opacity: containerOpacity }]}
    >
      <View style={styles.center}>
        <Animated.View
          style={{
            opacity: sunOpacity,
            transform: [{ scale: sunScale }, { rotate: spin }],
          }}
        >
          <Svg width={56} height={56} viewBox="0 0 24 24" fill="none">
            <Circle
              cx="12"
              cy="12"
              r="4.5"
              stroke={appColors.text}
              strokeWidth={1.3}
              strokeLinecap="round"
            />
            <Path
              d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"
              stroke={appColors.text}
              strokeWidth={1.3}
              strokeLinecap="round"
            />
          </Svg>
        </Animated.View>

        {fontsLoaded ? (
          <Animated.View
            style={[
              styles.taglineWrap,
              {
                opacity: textOpacity,
                transform: [{ translateY: textTranslateY }],
              },
            ]}
          >
            <Text style={styles.brand}>Whatbytes</Text>
            <Text style={styles.tagline}>Small steps, big results</Text>
            <Animated.View
              style={[styles.accentLine, { transform: [{ scaleX: lineScaleX }] }]}
            />
          </Animated.View>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: appColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  center: {
    alignItems: 'center',
    gap: 14,
  },
  taglineWrap: {
    alignItems: 'center',
    gap: 4,
  },
  brand: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
    color: appColors.text,
  },
  tagline: {
    fontFamily: 'Caveat_500Medium',
    fontSize: 20,
    lineHeight: 24,
    color: appColors.muted,
  },
  accentLine: {
    marginTop: 8,
    width: 48,
    height: 2,
    borderRadius: 1,
    backgroundColor: appColors.primaryButton,
  },
});
