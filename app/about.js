import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Moon, Sparkles, Brain, Heart } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <ArrowLeft size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>About DreamSight</Text>
            <View style={styles.backButton} />
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* App Icon & Title */}
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Moon size={64} color={COLORS.accent.gold} />
              </View>
              <Text style={styles.appName}>DreamSight</Text>
              <Text style={styles.tagline}>Unlock the secrets of your dreams</Text>
              <Text style={styles.version}>Version 1.0.0</Text>
            </View>

            {/* Mission Section */}
            <View style={[styles.card, SHADOWS.card]}>
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Heart size={24} color={COLORS.accent.gold} />
                  <Text style={styles.cardTitle}>Our Mission</Text>
                </View>
                <Text style={styles.cardText}>
                  DreamSight helps you explore the hidden meanings in your dreams through the
                  power of artificial intelligence. We believe dreams are windows to the
                  subconscious, offering valuable insights into our emotions, fears, and desires.
                </Text>
              </LinearGradient>
            </View>

            {/* Features Section */}
            <View style={[styles.card, SHADOWS.card]}>
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Sparkles size={24} color={COLORS.accent.gold} />
                  <Text style={styles.cardTitle}>What We Offer</Text>
                </View>
                <View style={styles.featureList}>
                  <Text style={styles.featureItem}>
                    🔮 Multiple interpretation perspectives (Mystical, Psychological, Islamic, Cosmic)
                  </Text>
                  <Text style={styles.featureItem}>
                    📔 Personal dream journal with search and filtering
                  </Text>
                  <Text style={styles.featureItem}>
                    💬 AI chat assistant to explore your dreams deeper
                  </Text>
                  <Text style={styles.featureItem}>
                    📊 Dream statistics and insights tracking
                  </Text>
                  <Text style={styles.featureItem}>
                    🎨 Beautiful, intuitive interface designed for reflection
                  </Text>
                </View>
              </LinearGradient>
            </View>

            {/* Technology Section */}
            <View style={[styles.card, SHADOWS.card]}>
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Brain size={24} color={COLORS.accent.gold} />
                  <Text style={styles.cardTitle}>Powered by AI</Text>
                </View>
                <Text style={styles.cardText}>
                  DreamSight uses advanced artificial intelligence from OpenAI to analyze your
                  dreams and provide meaningful interpretations. Our AI is trained to understand
                  symbolism, emotions, and context to deliver personalized insights.
                </Text>
              </LinearGradient>
            </View>

            {/* Privacy & Security */}
            <View style={styles.infoSection}>
              <Text style={styles.infoTitle}>Privacy & Security</Text>
              <Text style={styles.infoText}>
                Your dreams are personal and private. All data is stored securely on your device
                with encryption. We never share your dreams with third parties.
              </Text>
            </View>

            {/* Credits */}
            <View style={styles.creditsSection}>
              <Text style={styles.creditsTitle}>Credits</Text>
              <Text style={styles.creditsText}>
                Dream interpretation powered by OpenAI{'\n'}
                Icons from Lucide Icons{'\n'}
                Built with React Native & Expo
              </Text>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Made with ❤️ for dreamers everywhere
              </Text>
              <Text style={styles.copyright}>
                © 2024 DreamSight. All rights reserved.
              </Text>
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
  },

  // Logo Section
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
    paddingVertical: SPACING.xl,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderWidth: 3,
    borderColor: COLORS.accent.gold,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  appName: {
    fontSize: TYPOGRAPHY.sizes.h1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
    marginBottom: SPACING.xs,
  },
  tagline: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
  },
  version: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
  },

  // Cards
  card: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  cardText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * 1.6,
  },

  // Features
  featureList: {
    gap: SPACING.md,
  },
  featureItem: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * 1.5,
  },

  // Info Section
  infoSection: {
    marginBottom: SPACING.xl,
    padding: SPACING.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  infoTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  infoText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * 1.5,
  },

  // Credits
  creditsSection: {
    marginBottom: SPACING.xl,
    alignItems: 'center',
  },
  creditsTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  creditsText: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.sizes.small * 1.6,
  },

  // Footer
  footer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    paddingTop: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
  },
  footerText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
  },
  copyright: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
  },
});
