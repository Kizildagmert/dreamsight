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
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, GRADIENTS } from '../constants/theme';

export default function PrivacyPolicyScreen() {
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
            <Text style={styles.headerTitle}>Privacy Policy</Text>
            <View style={styles.backButton} />
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.updateDate}>Last Updated: December 2024</Text>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>1. Information We Collect</Text>
              <Text style={styles.paragraph}>
                DreamSight is designed with your privacy in mind. We collect and store the following
                information locally on your device:
              </Text>
              <Text style={styles.paragraph}>
                • Dream descriptions you submit for interpretation{'\n'}
                • AI-generated interpretations and analyses{'\n'}
                • Usage statistics and app preferences{'\n'}
                • Chat history with the AI assistant
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
              <Text style={styles.paragraph}>
                Your data is used exclusively to:
              </Text>
              <Text style={styles.paragraph}>
                • Provide AI-powered dream interpretations{'\n'}
                • Maintain your personal dream journal{'\n'}
                • Generate insights and statistics{'\n'}
                • Improve your app experience
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>3. Data Storage and Security</Text>
              <Text style={styles.paragraph}>
                All your dreams and personal data are stored locally on your device using encrypted
                storage. We do not store your dreams on external servers unless you explicitly
                enable cloud backup features.
              </Text>
              <Text style={styles.paragraph}>
                Dream interpretations are processed through OpenAI's API, which operates under
                their own privacy policy. We do not retain copies of your dreams on our servers.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>4. Third-Party Services</Text>
              <Text style={styles.paragraph}>
                DreamSight uses the following third-party services:
              </Text>
              <Text style={styles.paragraph}>
                • OpenAI API for dream interpretation{'\n'}
                • App Store / Google Play for payment processing{'\n'}
                • Analytics services for app performance monitoring
              </Text>
              <Text style={styles.paragraph}>
                These services have their own privacy policies governing the use of your information.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>5. Data Sharing</Text>
              <Text style={styles.paragraph}>
                We do not sell, trade, or share your personal information or dream data with third
                parties for marketing purposes. Your dreams remain private and are never shared
                without your explicit consent.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>6. Your Rights</Text>
              <Text style={styles.paragraph}>
                You have the right to:
              </Text>
              <Text style={styles.paragraph}>
                • Access all data stored in the app{'\n'}
                • Delete your dreams at any time{'\n'}
                • Clear your entire history{'\n'}
                • Export your data{'\n'}
                • Request account deletion
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>7. Children's Privacy</Text>
              <Text style={styles.paragraph}>
                DreamSight is not intended for users under the age of 13. We do not knowingly
                collect personal information from children under 13.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>8. Changes to This Policy</Text>
              <Text style={styles.paragraph}>
                We may update this privacy policy from time to time. We will notify you of any
                changes by posting the new privacy policy in the app and updating the "Last Updated"
                date.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>9. Contact Us</Text>
              <Text style={styles.paragraph}>
                If you have any questions about this Privacy Policy, please contact us at:
              </Text>
              <Text style={styles.contactEmail}>support@dreamsight.app</Text>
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
  updateDate: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
    marginBottom: SPACING.xl,
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
    marginBottom: SPACING.md,
  },
  paragraph: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * 1.6,
    marginBottom: SPACING.md,
  },
  contactEmail: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.accent.gold,
    marginTop: SPACING.sm,
  },
});
