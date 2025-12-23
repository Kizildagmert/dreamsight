import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Settings,
  Star,
  BookOpen,
  Eye,
  Sparkles,
  ChevronRight,
  CreditCard,
  Palette,
  Languages,
  HelpCircle,
  ExternalLink,
  Trash2,
  Moon,
  Zap,
  Diamond,
  Flame,
  Crown,
  TrendingUp,
  Calendar,
  Edit2,
  Check,
  X as XIcon,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDreams } from '../../contexts/DreamContext';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../../constants/theme';
import { t, setLanguage, getCurrentLanguage, useLanguageChange } from '../../utils/i18n';
import { AVATAR_PRESETS, getAvatarPreset } from '../../utils/avatarPresets';
import { useToast } from '../../contexts/ToastContext';

export default function ProfileScreen() {
  const router = useRouter();
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState('');
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());
  const [, forceUpdate] = useState(0);
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);
  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const {
    dreams,
    clearAllDreams,
    isPremiumUser,
    premiumExpiryDate,
    refreshPremiumStatus,
    userProfile,
    updateUserProfile,
    getStatistics,
  } = useDreams();
  const toast = useToast();

  // Listen for language changes
  useEffect(() => {
    const unsubscribe = useLanguageChange((lang) => {
      setCurrentLang(lang);
      forceUpdate(prev => prev + 1);
    });
    return unsubscribe;
  }, []);

  // Calculate stats
  const dreamCount = dreams.length;
  const lucidCount = dreams.filter(d => d.type === 'LUCID').length;
  const lucidRate = dreamCount > 0 ? Math.round((lucidCount / dreamCount) * 100) : 0;

  // Get additional statistics
  const statistics = getStatistics();

  // Progressive level calculation
  const calculateLevel = (totalDreams) => {
    let level = 1;
    let dreamsNeeded = 0;
    let dreamsUsed = 0;

    while (dreamsUsed + level <= totalDreams) {
      dreamsUsed += level;
      level++;
    }

    dreamsNeeded = level;
    const dreamsInCurrentLevel = totalDreams - dreamsUsed;
    const progress = (dreamsInCurrentLevel / dreamsNeeded) * 100;
    const dreamsToNext = dreamsNeeded - dreamsInCurrentLevel;

    return { level, progress, dreamsToNext, dreamsNeeded };
  };

  const { level, progress: levelProgress, dreamsToNext: nextLevelDreams, dreamsNeeded } = calculateLevel(dreamCount);

  // Get level title
  const getLevelTitle = (lvl) => {
    if (lvl >= 1 && lvl <= 20) {
      return t(`Level${lvl}`);
    }
    return t('level20');
  };

  const handleClearHistory = () => {
    Alert.alert(
      t('clearHistory'),
      t('clearHistoryConfirm'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('clear'),
          style: 'destructive',
          onPress: () => clearAllDreams(),
        },
      ]
    );
  };

  const handleResetOnboarding = async () => {
    try {
      // Clear the onboarding flag directly
      await AsyncStorage.removeItem('@dreamsight_onboarding_completed');

      Alert.alert(
        '✅ Onboarding Reset!',
        'The onboarding flag has been cleared.\n\n⚠️ IMPORTANT: You MUST completely close and restart the app to see onboarding screens.\n\n1. Close this app completely (swipe away from recent apps)\n2. Reopen the app\n3. You will see onboarding screens',
        [
          {
            text: 'OK',
            onPress: () => {
              toast.show({
                type: 'success',
                title: 'Success',
                message: 'Close and reopen the app to see onboarding'
              });
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to reset onboarding: ' + error.message);
    }
  };

  const handleLanguagePress = () => {
    setLanguageModalVisible(true);
  };

  const handleAvatarPress = () => {
    setAvatarModalVisible(true);
  };

  const handleAvatarSelect = async (avatarId) => {
    try {
      setIsUpdatingAvatar(true);
      await updateUserProfile({ avatar: avatarId, avatarType: 'preset' });
      setAvatarModalVisible(false);
      toast.show({
        type: 'success',
        title: t('success') || 'Success',
        message: t('avatarChanged') || 'Avatar updated successfully'
      });
    } catch (error) {
      toast.show({
        type: 'error',
        title: t('error') || 'Error',
        message: t('avatarChangeFailed') || 'Failed to update avatar'
      });
    } finally {
      setIsUpdatingAvatar(false);
    }
  };

  const handleNameEdit = () => {
    setTempName(userProfile.name);
    setEditingName(true);
  };

  const handleNameSave = async () => {
    if (tempName.trim()) {
      try {
        setIsUpdatingName(true);
        await updateUserProfile({ name: tempName.trim() });
        setEditingName(false);
        toast.show({
          type: 'success',
          title: t('success') || 'Success',
          message: t('nameUpdated') || 'Name updated successfully'
        });
      } catch (error) {
        toast.show({
          type: 'error',
          title: t('error') || 'Error',
          message: t('nameUpdateFailed') || 'Failed to update name'
        });
      } finally {
        setIsUpdatingName(false);
      }
    } else {
      setEditingName(false);
    }
  };

  const handleNameCancel = () => {
    setEditingName(false);
    setTempName('');
  };

  const currentAvatar = getAvatarPreset(userProfile.avatar);
  const AvatarIcon = {
    moon: Moon,
    star: Star,
    sparkles: Sparkles,
    eye: Eye,
    crown: Crown,
    diamond: Diamond,
    zap: Zap,
    flame: Flame,
  }[currentAvatar.id] || Moon;

  const MenuItem = ({ icon: Icon, iconColor, title, subtitle, onPress, showChevron = true, rightContent }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuIcon, { backgroundColor: `${iconColor}20` }]}>
          <Icon size={20} color={iconColor} />
        </View>
        <View style={styles.menuItemText}>
          <Text style={styles.menuItemTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightContent || (showChevron && (
        <ChevronRight size={20} color={COLORS.text.tertiary} />
      ))}
    </TouchableOpacity>
  );

  const StatCard = ({ icon: Icon, iconColor, value, label }) => (
    <View style={[styles.statCard, SHADOWS.card]}>
      <LinearGradient
        colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
        style={styles.statCardGradient}
      >
        <Icon size={24} color={iconColor} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{t('profile')}</Text>
            <TouchableOpacity style={styles.settingsButton}>
              <Settings size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Enhanced Profile Card */}
            <View style={[styles.profileCard, SHADOWS.card]}>
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
                style={styles.profileCardGradient}
              >
                {/* Avatar with glow */}
                <TouchableOpacity
                  style={styles.avatarContainer}
                  onPress={handleAvatarPress}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={[`${currentAvatar.color}40`, `${currentAvatar.color}10`]}
                    style={styles.avatarGlow}
                  >
                    <View style={[styles.avatar, { borderColor: currentAvatar.color }]}>
                      <AvatarIcon size={56} color={currentAvatar.color} />
                    </View>
                  </LinearGradient>
                  <View style={styles.changeAvatarBadge}>
                    <Edit2 size={12} color={COLORS.text.button} />
                  </View>
                </TouchableOpacity>

                {/* Editable Name */}
                <View style={styles.profileInfo}>
                  {editingName ? (
                    <View style={styles.nameEditContainer}>
                      <TextInput
                        style={styles.nameInput}
                        value={tempName}
                        onChangeText={setTempName}
                        placeholder={t('yourName')}
                        placeholderTextColor={COLORS.text.tertiary}
                        maxLength={30}
                        autoFocus
                      />
                      <View style={styles.nameEditButtons}>
                        <TouchableOpacity
                          style={styles.nameEditButton}
                          onPress={handleNameSave}
                        >
                          <Check size={20} color="#4CAF50" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.nameEditButton}
                          onPress={handleNameCancel}
                        >
                          <XIcon size={20} color="#E85D75" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.nameContainer}
                      onPress={handleNameEdit}
                    >
                      <Text style={styles.profileName}>{userProfile.name}</Text>
                      <Edit2 size={16} color={COLORS.text.tertiary} style={{ marginLeft: 8 }} />
                    </TouchableOpacity>
                  )}
                </View>

                {/* Enhanced Level Badge with glow */}
                <LinearGradient
                  colors={[COLORS.accent.gold, '#9D50BB']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.levelBadge, SHADOWS.button]}
                >
                  <Star size={20} color={COLORS.text.button} fill={COLORS.text.button} />
                  <Text style={styles.levelText}>Level {level}</Text>
                </LinearGradient>
              </LinearGradient>
            </View>

            {/* Motivational Progress Bar */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('dreamJourneyProgress')}</Text>
            </View>
            <View style={[styles.progressCard, SHADOWS.card]}>
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
                style={styles.progressCardGradient}
              >
                <View style={styles.progressHeader}>
                  <Text style={styles.progressTitle}>
                    {nextLevelDreams} {nextLevelDreams === 1 ? t('moreDream') : t('moreDreams')} {t('nextRank')} {level + 1}!
                  </Text>
                  <Text style={styles.progressPercentage}>{Math.round(levelProgress)}%</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <LinearGradient
                    colors={levelProgress >= 90 ? [COLORS.accent.gold, '#FF9F43'] : [COLORS.accent.gold, '#9D50BB']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressBarFill, { width: `${levelProgress}%` }]}
                  />
                </View>
                <Text style={styles.progressSubtitle}>
                  {levelProgress >= 90 ? t('almostThere') : t('keepGoing')}
                </Text>
              </LinearGradient>
            </View>

            {/* Expanded Statistics - 6 cards in 2 columns */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('keyStats')}</Text>
            </View>
            <View style={styles.statsGrid}>
              <StatCard
                icon={BookOpen}
                iconColor="#5B9FED"
                value={dreamCount}
                label={t('totalDreams')}
              />
              <StatCard
                icon={Eye}
                iconColor="#5EE8DF"
                value={`${lucidRate}%`}
                label={t('lucidRate')}
              />
              <StatCard
                icon={Sparkles}
                iconColor="#FF9F43"
                value={statistics.mostCommonSymbol || t('noSymbols')}
                label={t('mostCommonSymbol')}
              />
              <StatCard
                icon={TrendingUp}
                iconColor="#9D50BB"
                value={statistics.avgInsightScore}
                label={t('avgInsightScore')}
              />
              <StatCard
                icon={Flame}
                iconColor="#E85D75"
                value={`${statistics.currentStreak} ${t('days')}`}
                label={t('currentStreak')}
              />
              <StatCard
                icon={Calendar}
                iconColor="#B8A4E8"
                value={statistics.monthlyCount}
                label={t('thisMonth')}
              />
            </View>

            {/* Premium Card */}
            <TouchableOpacity
              style={[styles.premiumCard, SHADOWS.button]}
              activeOpacity={0.8}
              onPress={() => router.push('/premium')}
            >
              <LinearGradient
                colors={['rgba(41, 50, 85, 0.6)', 'rgba(26, 35, 70, 0.8)']}
                style={styles.premiumCardGradient}
              >
                <View style={styles.premiumContent}>
                  <Sparkles size={24} color={COLORS.accent.gold} />
                  <View style={styles.premiumText}>
                    <Text style={styles.premiumSubtitle}>{isPremiumUser ? t('premiumActiveShort') : t('premiumSubtitle')}</Text>
                    <Text style={styles.premiumDescription}>
                      {isPremiumUser
                        ? (premiumExpiryDate
                          ? `${t('activeUntil')} ${new Date(premiumExpiryDate).toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`
                          : t('premiumActiveDesc'))
                        : t('unlimitedInterpretations')}
                    </Text>
                  </View>
                  <View style={styles.premiumArrow}>
                    <ChevronRight size={24} color={COLORS.text.primary} />
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>

            {/* Account Settings Section */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('accountSettings')}</Text>
            </View>
            <View style={styles.menuSection}>
              <MenuItem
                icon={CreditCard}
                iconColor="#5EE8DF"
                title={t('subscriptions')}
                subtitle={isPremiumUser ? t('premiumActiveShort') : t('freePlan')}
              />
              <MenuItem
                icon={Sparkles}
                iconColor={COLORS.accent.gold}
                title={t('gallery')}
                subtitle={`${dreams.filter(d => d.imageUrl).length} ${t('visualizations')}`}
                onPress={() => router.push('/gallery')}
              />
              <MenuItem
                icon={Languages}
                iconColor="#9D50BB"
                title={t('language')}
                subtitle={currentLang === 'tr' ? 'Türkçe' : 'English'}
                onPress={handleLanguagePress}
              />
            </View>

            {/* App Settings Section */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('appSettings')}</Text>
            </View>
            <View style={styles.menuSection}>
              <MenuItem
                icon={Trash2}
                iconColor="#E85D75"
                title={t('clearHistory')}
                showChevron={false}
                onPress={handleClearHistory}
              />
            </View>

            {/* Help & Support */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('helpSupport')}</Text>
            </View>
            <View style={styles.menuSection}>
              <MenuItem
                icon={HelpCircle}
                iconColor="#5B9FED"
                title={t('helpSupport')}
                rightContent={<ExternalLink size={20} color={COLORS.text.tertiary} />}
                onPress={() => router.push('/support')}
              />
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>

      {/* Avatar Selection Modal */}
      <Modal
        visible={avatarModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAvatarModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.avatarModalContent}>
            <LinearGradient
              colors={['rgba(41, 50, 85, 0.98)', 'rgba(26, 35, 70, 0.98)']}
              style={styles.avatarModalGradient}
            >
              <Text style={styles.avatarModalTitle}>{t('chooseAvatar')}</Text>
              <Text style={styles.avatarModalSubtitle}>{t('mysticalAvatars')}</Text>

              <View style={styles.avatarGrid}>
                {AVATAR_PRESETS.map((preset) => {
                  const PresetIcon = {
                    moon: Moon,
                    star: Star,
                    sparkles: Sparkles,
                    eye: Eye,
                    crown: Crown,
                    diamond: Diamond,
                    zap: Zap,
                    flame: Flame,
                  }[preset.id] || Moon;

                  const isSelected = userProfile.avatar === preset.id;

                  return (
                    <TouchableOpacity
                      key={preset.id}
                      style={[
                        styles.avatarOption,
                        isSelected && styles.avatarOptionSelected
                      ]}
                      onPress={() => handleAvatarSelect(preset.id)}
                      activeOpacity={0.8}
                    >
                      <LinearGradient
                        colors={isSelected
                          ? [`${preset.color}40`, `${preset.color}20`]
                          : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                        style={styles.avatarOptionGradient}
                      >
                        <View style={[styles.avatarOptionIcon, { borderColor: preset.color }]}>
                          <PresetIcon size={32} color={preset.color} />
                        </View>
                        <Text style={styles.avatarOptionName}>{preset.name}</Text>
                        {isSelected && (
                          <View style={[styles.checkmark, { backgroundColor: preset.color }]}>
                            <Check size={16} color={COLORS.text.button} />
                          </View>
                        )}
                      </LinearGradient>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TouchableOpacity
                style={styles.avatarModalClose}
                onPress={() => setAvatarModalVisible(false)}
              >
                <Text style={styles.avatarModalCloseText}>{t('cancel')}</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>

      {/* Language Selection Modal */}
      <Modal
        visible={languageModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.languageModalContent}>
            <LinearGradient
              colors={['rgba(41, 50, 85, 0.98)', 'rgba(26, 35, 70, 0.98)']}
              style={styles.languageModalGradient}
            >
              <Text style={styles.languageModalTitle}>Select Language</Text>
              <Text style={styles.languageModalSubtitle}>Dil Seçin</Text>

              <View style={styles.languageOptions}>
                {/* Turkish Option */}
                <TouchableOpacity
                  style={[
                    styles.languageOption,
                    currentLang === 'tr' && styles.languageOptionActive
                  ]}
                  onPress={async () => {
                    await setLanguage('tr');
                    setLanguageModalVisible(false);
                  }}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={currentLang === 'tr'
                      ? [COLORS.accent.gold, '#9D50BB']
                      : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.languageOptionGradient}
                  >
                    <Text style={styles.languageFlag}>🇹🇷</Text>
                    <View style={styles.languageTextContainer}>
                      <Text style={[
                        styles.languageOptionText,
                        currentLang === 'tr' && styles.languageOptionTextActive
                      ]}>Türkçe</Text>
                      <Text style={styles.languageOptionSubtext}>Turkish</Text>
                    </View>
                    {currentLang === 'tr' && (
                      <View style={styles.checkmark}>
                        <Check size={20} color={COLORS.text.button} />
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* English Option */}
                <TouchableOpacity
                  style={[
                    styles.languageOption,
                    currentLang === 'en' && styles.languageOptionActive
                  ]}
                  onPress={async () => {
                    await setLanguage('en');
                    setLanguageModalVisible(false);
                  }}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={currentLang === 'en'
                      ? [COLORS.accent.gold, '#9D50BB']
                      : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.languageOptionGradient}
                  >
                    <Text style={styles.languageFlag}>🇬🇧</Text>
                    <View style={styles.languageTextContainer}>
                      <Text style={[
                        styles.languageOptionText,
                        currentLang === 'en' && styles.languageOptionTextActive
                      ]}>English</Text>
                      <Text style={styles.languageOptionSubtext}>İngilizce</Text>
                    </View>
                    {currentLang === 'en' && (
                      <View style={styles.checkmark}>
                        <Check size={20} color={COLORS.text.button} />
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.languageModalClose}
                onPress={() => setLanguageModalVisible(false)}
              >
                <Text style={styles.languageModalCloseText}>Cancel / İptal</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View >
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
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.h1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  settingsButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
  },

  // Enhanced Profile Card
  profileCard: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
  },
  profileCardGradient: {
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
  },
  avatarContainer: {
    marginBottom: SPACING.md,
    position: 'relative',
  },
  avatarGlow: {
    padding: SPACING.md,
    borderRadius: 70,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeAvatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accent.gold,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.background.primary,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileName: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  nameEditContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  nameInput: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.accent.gold,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    minWidth: 200,
    textAlign: 'center',
  },
  nameEditButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  nameEditButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.pill,
    gap: SPACING.sm,
  },
  levelText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.button,
  },

  // Section Headers
  sectionHeader: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.tertiary,
    letterSpacing: 1.5,
  },

  // Progress Card
  progressCard: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  progressCardGradient: {
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  progressTitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.primary,
    flex: 1,
  },
  progressPercentage: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 5,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressSubtitle: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.accent.gold,
    textAlign: 'center',
  },

  // Statistics Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  statCard: {
    width: '48%',
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  statCardGradient: {
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
    minHeight: 120,
    justifyContent: 'center',
  },
  statValue: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },

  // Premium Card
  premiumCard: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  premiumCardGradient: {
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.accent.gold,
    borderRadius: RADIUS.lg,
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  premiumText: {
    flex: 1,
  },
  premiumSubtitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  premiumDescription: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.secondary,
  },
  premiumArrow: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Menu Section
  menuSection: {
    marginBottom: SPACING.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(41, 50, 85, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.primary,
  },
  menuItemSubtitle: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.tertiary,
    marginTop: 2,
  },

  // Avatar Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  avatarModalContent: {
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  avatarModalGradient: {
    padding: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  avatarModalTitle: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  avatarModalSubtitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  avatarOption: {
    width: '48%',
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  avatarOptionSelected: {
    transform: [{ scale: 1.02 }],
  },
  avatarOptionGradient: {
    padding: SPACING.lg,
    alignItems: 'center',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
  },
  avatarOptionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  avatarOptionName: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.primary,
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarModalClose: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  avatarModalCloseText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.secondary,
  },

  // Language Modal
  languageModalContent: {
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  languageModalGradient: {
    padding: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  languageModalTitle: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  languageModalSubtitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  languageOptions: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  languageOption: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  languageOptionActive: {
    transform: [{ scale: 1.02 }],
  },
  languageOptionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  languageFlag: {
    fontSize: 40,
  },
  languageTextContainer: {
    flex: 1,
  },
  languageOptionText: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  languageOptionTextActive: {
    color: COLORS.text.button,
  },
  languageOptionSubtext: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.secondary,
  },
  languageModalClose: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  languageModalCloseText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.secondary,
  },
});
