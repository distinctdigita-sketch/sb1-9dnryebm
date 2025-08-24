import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence,
  withDelay,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { Calendar, Users, Sparkles } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const taglineTranslateY = useSharedValue(30);
  const iconScale = useSharedValue(0);
  const iconRotation = useSharedValue(0);
  const sparkleOpacity = useSharedValue(0);
  const sparkleScale = useSharedValue(0);

  useEffect(() => {
    // Logo animation
    logoScale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.back(1.7)) });
    logoOpacity.value = withTiming(1, { duration: 600 });

    // Icons animation
    iconScale.value = withDelay(400, withTiming(1, { duration: 600, easing: Easing.out(Easing.back(1.5)) }));
    iconRotation.value = withDelay(400, withTiming(360, { duration: 1000 }));

    // Sparkles animation
    sparkleOpacity.value = withDelay(800, withSequence(
      withTiming(1, { duration: 400 }),
      withTiming(0.7, { duration: 400 }),
      withTiming(1, { duration: 400 })
    ));
    sparkleScale.value = withDelay(800, withSequence(
      withTiming(1.2, { duration: 400 }),
      withTiming(0.8, { duration: 400 }),
      withTiming(1, { duration: 400 })
    ));

    // Tagline animation
    taglineOpacity.value = withDelay(1000, withTiming(1, { duration: 600 }));
    taglineTranslateY.value = withDelay(1000, withTiming(0, { duration: 600, easing: Easing.out(Easing.quad) }));

    // Finish animation
    const timer = setTimeout(() => {
      runOnJS(onFinish)();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslateY.value }],
  }));

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: iconScale.value },
      { rotate: `${iconRotation.value}deg` }
    ],
  }));

  const sparkleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: sparkleOpacity.value,
    transform: [{ scale: sparkleScale.value }],
  }));

  return (
    <LinearGradient
      colors={['#2563EB', '#1E40AF', '#1E3A8A']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Floating sparkles */}
        <Animated.View style={[styles.sparkle, styles.sparkle1, sparkleAnimatedStyle]}>
          <Sparkles size={16} color="#FFFFFF" />
        </Animated.View>
        <Animated.View style={[styles.sparkle, styles.sparkle2, sparkleAnimatedStyle]}>
          <Sparkles size={12} color="#FFFFFF" />
        </Animated.View>
        <Animated.View style={[styles.sparkle, styles.sparkle3, sparkleAnimatedStyle]}>
          <Sparkles size={20} color="#FFFFFF" />
        </Animated.View>

        {/* Main logo area */}
        <View style={styles.logoContainer}>
          <Animated.View style={[styles.logoBackground, logoAnimatedStyle]}>
            <Animated.View style={[styles.iconContainer, iconAnimatedStyle]}>
              <Calendar size={40} color="#2563EB" />
            </Animated.View>
          </Animated.View>
          
          <Animated.Text style={[styles.logo, logoAnimatedStyle]}>
            Planaa
          </Animated.Text>
        </View>

        {/* Tagline */}
        <Animated.View style={[styles.taglineContainer, taglineAnimatedStyle]}>
          <Text style={styles.tagline}>Plan. Register. Attend.</Text>
          <View style={styles.featureIcons}>
            <View style={styles.featureIcon}>
              <Calendar size={16} color="#E2E8F0" />
            </View>
            <View style={styles.featureIcon}>
              <Users size={16} color="#E2E8F0" />
            </View>
          </View>
        </Animated.View>

        {/* Loading indicator */}
        <View style={styles.loadingContainer}>
          <View style={styles.loadingDots}>
            <View style={[styles.dot, styles.dot1]} />
            <View style={[styles.dot, styles.dot2]} />
            <View style={[styles.dot, styles.dot3]} />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  sparkle: {
    position: 'absolute',
  },
  sparkle1: {
    top: height * 0.2,
    left: width * 0.2,
  },
  sparkle2: {
    top: height * 0.3,
    right: width * 0.15,
  },
  sparkle3: {
    bottom: height * 0.3,
    left: width * 0.1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoBackground: {
    width: 100,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  iconContainer: {
    padding: 8,
  },
  logo: {
    fontSize: 48,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  taglineContainer: {
    alignItems: 'center',
    gap: 16,
  },
  tagline: {
    fontSize: 18,
    fontFamily: 'Inter-Medium',
    color: '#E2E8F0',
    textAlign: 'center',
  },
  featureIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  featureIcon: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 100,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    opacity: 0.6,
  },
  dot1: {
    animationDelay: '0s',
  },
  dot2: {
    animationDelay: '0.2s',
  },
  dot3: {
    animationDelay: '0.4s',
  },
});