import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Brain, Moon, Sparkles, Globe, Star, Zap, User } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDreams } from '../../contexts/DreamContext';
import { interpretDream, getMoodColor } from '../../services/openai';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../../constants/theme';
import { t, useLanguageChange } from '../../utils/i18n';
import { useToast } from '../../contexts/ToastContext';
import InterpreterModal from '../../components/InterpreterModal';

export default function HomeScreen() {
  const toast = useToast();
  const [dreamText, setDreamText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState('mystic');
  const [modalVisible, setModalVisible] = useState(false);
  const [, forceUpdate] = useState(0);
  const router = useRouter();
  const { setCurrentDream, checkDailyLimit, recordInterpretation, isPremiumUser } = useDreams();

  // Animation refs
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Listen for language changes
  useEffect(() => {
    const unsubscribe = useLanguageChange(() => {
      forceUpdate(prev => prev + 1);
    });
    return unsubscribe;
  }, []);

  // Pulse animation for loading state
  useEffect(() => {
    if (isLoading) {
      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Rotate animation
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      pulseAnim.setValue(1);
      rotateAnim.setValue(0);
    }
  }, [isLoading]);

  const personas = [
    {
      id: 'mystic',
      icon: Sparkles,
      label: t('mysticGuide'),
      description: t('mysticGuideDesc'),
      color: COLORS.accent.gold,
    },
    {
      id: 'psychological',
      icon: Brain,
      label: t('psychologicalAnalysis'),
      description: t('psychologicalAnalysisDesc'),
      color: '#9D50BB',
    },
    {
      id: 'islamic',
      icon: Moon,
      label: t('islamicInterpretation'),
      description: t('islamicInterpretationDesc'),
      color: '#5EE8DF',
    },
    {
      id: 'cosmic',
      icon: Globe,
      label: t('cosmicMessage'),
      description: t('cosmicMessageDesc'),
      color: '#5B9FED',
    },
    {
      id: 'oracle',
      icon: Moon,
      label: t('dreamOracle'),
      description: t('dreamOracleDesc'),
      color: '#B8A4E8',
    },
    {
      id: 'kabbalistic',
      icon: Star,
      label: t('kabbalisticWisdom'),
      description: t('kabbalisticWisdomDesc'),
      color: '#6B9BD1',
    },
    {
      id: 'shamanic',
      icon: Zap,
      label: t('shamanicJourney'),
      description: t('shamanicJourneyDesc'),
      color: '#E89B5E',
    },
    {
      id: 'tarot',
      icon: Sparkles,
      label: t('tarotReading'),
      description: t('tarotReadingDesc'),
      color: '#D97FB8',
    },
    {
      id: 'vedic',
      icon: User,
      label: t('vedicInsight'),
      description: t('vedicInsightDesc'),
      color: '#F4A460',
    },
  ];

  const symbols = [
    { id: 1, icon: 'cloud', label: 'Flying' },
    { id: 2, icon: 'walk', label: 'Being chased' },
    { id: 3, icon: 'water', label: 'Deep Water' },
    { id: 4, icon: 'moon', label: 'Late' },
  ];

  const handleInterpret = async () => {
    // Validate empty
    if (!dreamText.trim()) {
      toast.show({
        type: 'warning',
        title: t('dreamRequired'),
        message: t('pleaseDream')
      });
      return;
    }

    // Validate minimum length (20 characters)
    if (dreamText.trim().length < 20) {
      toast.show({
        type: 'warning',
        title: t('dreamTooShort'),
        message: t('dreamTooShortMessage')
      });
      return;
    }

    // Validate maximum length (1500 characters)
    if (dreamText.trim().length > 1500) {
      toast.show({
        type: 'warning',
        title: t('dreamTooLong'),
        message: t('dreamTooLongMessage')
      });
      return;
    }

    // Check daily limit
    const { hasLimit, canInterpret } = checkDailyLimit();

    if (hasLimit && !canInterpret) {
      // Navigate to premium page if limit reached
      router.push('/premium');
      return;
    }

    setIsLoading(true);

    try {
      // Call OpenAI API to interpret the dream with selected persona
      const aiResponse = await interpretDream(dreamText, selectedPersona);

      // Map AI response to our data structure
      const dreamData = {
        text: dreamText,
        interpretation: {
          title: aiResponse.title,
          content: aiResponse.interpretation,
        },
        symbols: aiResponse.symbols.map((symbol, index) => ({
          id: index + 1,
          title: symbol.name,
          description: symbol.meaning,
          color: COLORS.accent.gold,
        })),
        mood: aiResponse.mood,
        type: aiResponse.category || 'LUCID',
        typeBadgeColor: getMoodColor(aiResponse.mood),
        confidence: '94%',
        insightScore: aiResponse.insightScore || 85,
        persona: selectedPersona,
      };

      // Set the dream data for the result screen
      setCurrentDream(dreamData);

      // Record this interpretation (sets today's date)
      await recordInterpretation();

      // Navigate to result screen
      router.push('/result');

      // Clear the input
      setDreamText('');
    } catch (error) {
      // Translate error message
      const errorMessage = error.message === 'INVALID_CONTENT'
        ? t('invalidContent')
        : (error.message || t('interpretError'));

      toast.show({
        type: 'error',
        title: t('error'),
        message: errorMessage
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Check daily limit for UI state
  const { hasLimit, canInterpret } = checkDailyLimit();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={GRADIENTS.background}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Ionicons name="sparkles" size={28} color={COLORS.accent.gold} />
                <Text style={styles.logoText}>DreamSight</Text>
              </View>
              <View style={styles.headerRight}>
                {/* Premium Badge */}
                <TouchableOpacity
                  style={[
                    styles.premiumBadge,
                    isPremiumUser && styles.premiumBadgeActive
                  ]}
                  onPress={() => !isPremiumUser && router.push('/premium')}
                  activeOpacity={isPremiumUser ? 1 : 0.7}
                >
                  <Ionicons
                    name={isPremiumUser ? "star" : "sparkles"}
                    size={16}
                    color={isPremiumUser ? COLORS.text.button : '#B8A4E8'}
                  />
                  <Text style={[
                    styles.premiumBadgeText,
                    isPremiumUser && styles.premiumBadgeTextActive
                  ]}>
                    {isPremiumUser ? 'Premium' : 'Upgrade'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Main Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{t('homeTitle')}</Text>
              <Text style={styles.subtitle}>
                {t('homeSubtitle')}
              </Text>
            </View>

            {/* Dream Input */}
            <View style={[styles.inputContainer, SHADOWS.card]}>
              <TextInput
                style={styles.input}
                placeholder={t('dreamPlaceholder')}
                placeholderTextColor={COLORS.text.tertiary}
                multiline
                value={dreamText}
                onChangeText={setDreamText}
                textAlignVertical="top"
              />
              <TouchableOpacity style={styles.voiceButton}>
                <Ionicons name="mic-outline" size={20} color={COLORS.text.tertiary} />
              </TouchableOpacity>
            </View>

            {/* Interpreter Selection Button */}
            <View style={styles.interpreterSection}>
              <Text style={styles.sectionTitle}>{t('chooseGuide')}</Text>
              <TouchableOpacity
                style={[styles.interpreterButton, SHADOWS.card]}
                onPress={() => setModalVisible(true)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.interpreterGradient}
                >
                  {(() => {
                    const selected = personas.find(p => p.id === selectedPersona);
                    const IconComponent = selected?.icon || Sparkles;
                    return (
                      <>
                        <View style={[styles.interpreterIconContainer, { backgroundColor: `${selected?.color}20` }]}>
                          <IconComponent size={24} color={selected?.color || COLORS.accent.gold} />
                        </View>
                        <View style={styles.interpreterTextContainer}>
                          <Text style={styles.interpreterLabel}>{selected?.label}</Text>
                          <Text style={styles.interpreterDescription}>{selected?.description}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.text.tertiary} />
                      </>
                    );
                  })()}
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Interpreter Modal */}
            <InterpreterModal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              selectedPersona={selectedPersona}
              onSelectPersona={setSelectedPersona}
            />

            {/* Interpret Button */}
            <TouchableOpacity
              style={[
                styles.interpretButton,
                SHADOWS.button,
                isLoading && styles.interpretButtonDisabled,
                hasLimit && styles.interpretButtonPremium,
              ]}
              activeOpacity={0.8}
              onPress={handleInterpret}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Animated.View
                    style={{
                      transform: [
                        { scale: pulseAnim },
                        {
                          rotate: rotateAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0deg', '360deg'],
                          }),
                        },
                      ],
                    }}
                  >
                    <Ionicons name="sparkles" size={20} color={COLORS.text.button} />
                  </Animated.View>
                  <Text style={styles.interpretButtonText}>{t('interpreting')}</Text>
                </>
              ) : hasLimit ? (
                <>
                  <Ionicons name="lock-closed" size={20} color={COLORS.text.button} />
                  <Text style={styles.interpretButtonText}>{t('continueWithPremium')}</Text>
                </>
              ) : (
                <>
                  <Ionicons name="sparkles" size={20} color={COLORS.text.button} />
                  <Text style={styles.interpretButtonText}>{t('interpretDream')}</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Privacy Notice */}
            <View style={styles.privacyContainer}>
              <Ionicons name="lock-closed" size={14} color={COLORS.text.tertiary} />
              <Text style={styles.privacyText}>
                {hasLimit
                  ? t('dailyLimitReached')
                  : t('privacyEncrypted')}
              </Text>
            </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  logoText: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    borderColor: '#B8A4E8',
    backgroundColor: 'rgba(184, 164, 232, 0.15)',
  },
  premiumBadgeActive: {
    backgroundColor: COLORS.accent.gold,
    borderColor: COLORS.accent.gold,
  },
  premiumBadgeText: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#B8A4E8',
    letterSpacing: 0.5,
  },
  premiumBadgeTextActive: {
    color: COLORS.text.button,
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  titleContainer: {
    marginBottom: SPACING.xxxl,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.h1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.sizes.h1 * TYPOGRAPHY.lineHeights.tight,
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
  },
  inputContainer: {
    backgroundColor: COLORS.background.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    padding: SPACING.lg,
    minHeight: 200,
    marginBottom: SPACING.xxl,
    position: 'relative',
  },
  input: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.primary,
    fontWeight: TYPOGRAPHY.weights.regular,
    lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
    flex: 1,
    paddingRight: SPACING.xxxl,
  },
  voiceButton: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Interpreter Section
  interpreterSection: {
    marginBottom: SPACING.lg,
  },
  interpreterButton: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  interpreterGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  interpreterIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  interpreterTextContainer: {
    flex: 1,
  },
  interpreterLabel: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs / 2,
  },
  interpreterDescription: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
  },

  symbolsSection: {
    marginBottom: SPACING.xxxl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.tertiary,
    letterSpacing: 0.5,
    marginBottom: SPACING.lg,
  },
  symbolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  symbolPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.tags.lucidBg,
    borderWidth: 1,
    borderColor: COLORS.tags.lucid,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  symbolText: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.primary,
  },
  interpretButton: {
    backgroundColor: COLORS.accent.gold,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  interpretButtonDisabled: {
    backgroundColor: COLORS.text.tertiary,
    opacity: 0.7,
  },
  interpretButtonPremium: {
    backgroundColor: '#9D50BB',
  },
  interpretButtonText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.button,
  },
  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  privacyText: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.tertiary,
  },
});
