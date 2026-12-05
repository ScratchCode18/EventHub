import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 650,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 1600);

    return () => clearTimeout(timer);
  }, [fadeAnim, navigation, slideAnim]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.brandBox,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={styles.logoCircle}>
          <Ionicons name="sparkles" size={38} color={COLORS.white} />
        </View>
        <Text style={styles.brandName}>EventHub</Text>
        <Text style={styles.tagline}>
          Curated university events, workshops & campus life
        </Text>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>UNIVERSITY EDITION</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  brandBox: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 84,
    height: 84,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  brandName: {
    ...TYPOGRAPHY.hero,
    fontSize: 36,
    letterSpacing: -1,
    marginBottom: SPACING.sm,
  },
  tagline: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 260,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
  },
  footerText: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
    letterSpacing: 2,
  },
});
