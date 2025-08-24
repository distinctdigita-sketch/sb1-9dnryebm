import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp, SlideInLeft, SlideInRight } from 'react-native-reanimated';
import { Calendar, Users, Sparkles } from 'lucide-react-native';

export default function WelcomeScreen() {
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)');
    }
  }, [user]);

  return (
    <LinearGradient
      colors={['#2563EB', '#1E40AF']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Animated.View entering={FadeInUp.delay(300)} style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoBackground}>
              <Calendar size={32} color="#2563EB" />
            </View>
            <View style={styles.floatingIcons}>
              <Animated.View entering={SlideInLeft.delay(800)} style={[styles.floatingIcon, styles.icon1]}>
                <Users size={16} color="#FFFFFF" />
              </Animated.View>
              <Animated.View entering={SlideInRight.delay(1000)} style={[styles.floatingIcon, styles.icon2]}>
                <Sparkles size={14} color="#FFFFFF" />
              </Animated.View>
            </View>
          </View>
          <Text style={styles.logo}>Planaa</Text>
          <Text style={styles.tagline}>Plan. Register. Attend.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(600)} style={styles.buttonContainer}>
          <Link href="/(auth)/login" asChild>
            <Pressable style={[styles.button, styles.primaryButton]}>
              <Text style={styles.primaryButtonText}>Sign In</Text>
            </Pressable>
          </Link>

          <Link href="/(auth)/signup" asChild>
            <Pressable style={[styles.button, styles.secondaryButton]}>
              <Text style={styles.secondaryButtonText}>Create Account</Text>
            </Pressable>
          </Link>
        </Animated.View>

        <Animated.Text entering={FadeInDown.delay(800)} style={styles.description}>
          Create amazing events or discover experiences happening around you
        </Animated.Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 64,
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoBackground: {
    width: 80,
    height: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  floatingIcons: {
    position: 'absolute',
    width: 120,
    height: 120,
  },
  floatingIcon: {
    position: 'absolute',
    width: 28,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon1: {
    top: 10,
    left: -10,
  },
  icon2: {
    bottom: 15,
    right: -5,
  },
  logo: {
    fontSize: 48,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginBottom: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#E2E8F0',
    letterSpacing: 1,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 32,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  primaryButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 20,
  },
});