import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Mail, FileText, Shield, Info } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';

export default function SupportScreen() {
  const router = useRouter();

  const handleEmail = () => {
    Linking.openURL('mailto:support@dreamsight.app?subject=DreamSight Support');
  };

  const SupportItem = ({ icon: Icon, title, description, onPress }) => (
    <TouchableOpacity
      style={[styles.supportCard, SHADOWS.card]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <LinearGradient
        colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
        style={styles.cardGradient}
      >
        <View style={styles.iconContainer}>
          <Icon size={24} color={COLORS.accent.gold} />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardDescription}>{description}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <ArrowLeft size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Help & Support</Text>
            <View style={styles.backButton} />
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* App Info */}
            <View style={styles.appInfoContainer}>
              <Text style={styles.appTitle}>DreamSight</Text>
              <Text style={styles.appVersion}>Version 1.0.0</Text>
              <Text style={styles.appDescription}>
                AI-powered dream interpretation and journal app
              </Text>
            </View>

            {/* Support Cards */}
            <SupportItem
              icon={Mail}
              title="Contact Support"
              description="Get help from our support team"
              onPress={handleEmail}
            />

            <SupportItem
              icon={Shield}
              title="Privacy Policy"
              description="How we protect your data"
              onPress={() => router.push('/privacy-policy')}
            />

            <SupportItem
              icon={FileText}
              title="Terms of Service"
              description="Terms and conditions of use"
              onPress={() => router.push('/terms')}
            />

            <SupportItem
              icon={Info}
              title="About DreamSight"
              description="Learn more about our app"
              onPress={() => router.push('/about')}
            />

            {/* FAQ Section */}
            <View style={styles.faqSection}>
              <Text style={styles.sectionTitle}>FREQUENTLY ASKED QUESTIONS</Text>

              <View style={styles.faqCard}>
                <Text style={styles.faqQuestion}>How does dream interpretation work?</Text>
                <Text style={styles.faqAnswer}>
                  DreamSight uses advanced AI technology to analyze your dreams and provide
                  interpretations from multiple perspectives including mystical, psychological,
                  Islamic, and cosmic viewpoints.
                </Text>
              </View>

              <View style={styles.faqCard}>
                <Text style={styles.faqQuestion}>Is my data secure?</Text>
                <Text style={styles.faqAnswer}>
                  Yes! All your dreams and personal data are stored securely on your device
                  and encrypted. We respect your privacy and never share your data with third parties.
                </Text>
              </View>

              <View style={styles.faqCard}>
                <Text style={styles.faqQuestion}>What are the premium features?</Text>
                <Text style={styles.faqAnswer}>
                  Premium users get unlimited dream interpretations, chat with AI about dreams,
                  advanced analytics, and access to all interpretation personas without daily limits.
                </Text>
              </View>

              <View style={styles.faqCard}>
                <Text style={styles.faqQuestion}>How can I cancel my subscription?</Text>
                <Text style={styles.faqAnswer}>
                  You can manage or cancel your subscription anytime through your device's
                  App Store subscription settings.
                </Text>
              </View>
            </View>

            {/* Contact Info */}
            <View style={styles.contactSection}>
              <Text style={styles.contactTitle}>Need More Help?</Text>
              <Text style={styles.contactText}>
                Email us at support@dreamsight.app
              </Text>
              <Text style={styles.contactText}>
                We typically respond within 24-48 hours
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

  // App Info
  appInfoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  appTitle: {
    fontSize: TYPOGRAPHY.sizes.h1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
    marginBottom: SPACING.xs,
  },
  appVersion: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
    marginBottom: SPACING.sm,
  },
  appDescription: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },

  // Support Cards
  supportCard: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  cardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
    gap: SPACING.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  cardDescription: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.secondary,
  },

  // FAQ Section
  faqSection: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.tertiary,
    letterSpacing: 1.5,
    marginBottom: SPACING.lg,
  },
  faqCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: COLORS.border.light,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  faqQuestion: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  faqAnswer: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * 1.5,
  },

  // Contact Section
  contactSection: {
    marginTop: SPACING.xxl,
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  contactTitle: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  contactText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
});
