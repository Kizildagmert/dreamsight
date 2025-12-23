import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Search, Heart, Plus, BookOpen } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDreams } from '../../contexts/DreamContext';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../../constants/theme';
import { t, useLanguageChange } from '../../utils/i18n';

export default function JournalScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [, forceUpdate] = useState(0);
  const [showInsightInfo, setShowInsightInfo] = useState({});
  const router = useRouter();
  const { dreams, setCurrentDream, isPremiumUser } = useDreams();
  const [showFavorites, setShowFavorites] = useState(false);

  // Listen for language changes
  useEffect(() => {
    const unsubscribe = useLanguageChange(() => {
      forceUpdate(prev => prev + 1);
    });
    return unsubscribe;
  }, []);

  // Dynamic filter options with i18n
  const FILTER_OPTIONS = [
    { id: 'all', label: t('dreamTypeAll'), color: COLORS.accent.gold },
    { id: 'LUCID', label: t('dreamTypeLucid'), color: COLORS.tags.lucid },
    { id: 'KABUS', label: t('dreamTypeNightmare'), color: COLORS.tags.nightmare },
    { id: 'HABERCİ', label: t('dreamTypeMessenger'), color: COLORS.accent.blue },
    { id: 'BİLİNÇALTI', label: t('dreamTypeSubconscious'), color: '#9D50BB' },
    { id: 'DÖNÜŞÜM', label: t('dreamTypeTransformation'), color: '#5B9FED' },
  ];

  const handleDreamPress = (dream) => {
    setCurrentDream(dream);
    router.push('/result');
  };

  const toggleInsightInfo = (dreamId) => {
    setShowInsightInfo(prev => ({
      ...prev,
      [dreamId]: !prev[dreamId]
    }));
  };

  // Filter and search dreams
  const filteredDreams = dreams.filter((dream) => {
    const matchesSearch = searchQuery === '' ||
      dream.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dream.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dream.interpretation?.title?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = activeFilter === 'all' || dream.type === activeFilter;

    // Favorites filter
    const matchesFavorites = !showFavorites || dream.isFavorite === true;

    return matchesSearch && matchesFilter && matchesFavorites;
  });


  const getDreamTypeLabel = (type) => {
    const typeLabels = {
      'LUCID': t('dreamTypeLucid'),
      'KABUS': t('dreamTypeNightmare'),
      'HABERCİ': t('dreamTypeMessenger'),
      'BİLİNÇALTI': t('dreamTypeSubconscious'),
      'DÖNÜŞÜM': t('dreamTypeTransformation'),
    };
    return typeLabels[type] || type;
  };

  const renderDreamCard = ({ item, index }) => {
    // Ay değişimi kontrolü
    const showMonthHeader = index === 0 ||
      (index > 0 && filteredDreams[index - 1].month !== item.month);

    const showInfo = showInsightInfo[item.id];
    // Show interpretation content instead of dream text
    const interpretationText = item.interpretation?.content || item.description || '';
    const shouldTruncate = interpretationText.length > 100;

    // Get card gradient colors based on dream type badge color
    const cardColor = item.typeBadgeColor || COLORS.accent.gold;
    const gradientColors = [
      `${cardColor}15`,
      `${cardColor}08`,
    ];

    return (
      <>
        {showMonthHeader && (
          <View style={styles.monthHeader}>
            <Text style={styles.monthText}>{item.month}</Text>
          </View>
        )}
        <TouchableOpacity
          style={[styles.dreamCard, SHADOWS.card]}
          activeOpacity={0.8}
          onPress={() => {
            // Close tooltip when card is pressed
            if (showInfo) {
              toggleInsightInfo(item.id);
            }
            handleDreamPress(item);
          }}
        >
          <LinearGradient
            colors={gradientColors}
            style={styles.cardGradient}
          >
            {/* Type Badge */}
            <View style={styles.cardHeader}>
              <View style={[styles.typeBadge, { backgroundColor: `${item.typeBadgeColor}20`, borderColor: item.typeBadgeColor }]}>
                <View style={[styles.typeDot, { backgroundColor: item.typeBadgeColor }]} />
                <Text style={[styles.typeText, { color: item.typeBadgeColor }]}>
                  {getDreamTypeLabel(item.type)}
                </Text>
              </View>
              <View style={styles.dateContainer}>
                <Text style={styles.dateNumber}>{item.date}</Text>
                <Text style={styles.dateDay}>{item.day}</Text>
              </View>
            </View>

            {/* Title */}
            <Text style={styles.cardTitle}>{item.title}</Text>

            {/* Interpretation Text - Navigate to detail on tap */}
            <View>
              <Text
                style={styles.cardDescription}
                numberOfLines={2}
              >
                {interpretationText}
              </Text>
              {shouldTruncate && (
                <Text style={styles.tapToExpand}>{t('tapToExpand')}</Text>
              )}
            </View>

            {/* Tags and Score */}
            <View style={styles.cardFooter}>
              <View style={styles.tagsContainer}>
                {/* Persona Tag */}
                {item.persona && (
                  <View style={[
                    styles.tag,
                    styles.personaTag,
                    {
                      backgroundColor: `${item.personaColor || COLORS.accent.gold}20`,
                      borderColor: item.personaColor || COLORS.accent.gold
                    }
                  ]}>
                    <Text style={[
                      styles.tagText,
                      styles.personaTagText,
                      { color: item.personaColor || COLORS.accent.gold }
                    ]}>
                      {item.persona}
                    </Text>
                  </View>
                )}
                {/* Symbol Tags */}
                {item.tags.map((tag, idx) => (
                  <View key={idx} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.scoreContainer}>
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleInsightInfo(item.id);
                  }}
                  activeOpacity={0.7}
                  style={styles.scoreHeader}
                >
                  <Text style={styles.scoreLabel}>{t('insightScore')}</Text>
                  <Ionicons
                    name="information-circle-outline"
                    size={14}
                    color={COLORS.text.tertiary}
                    style={styles.infoIcon}
                  />
                </TouchableOpacity>
                <Text style={styles.scoreValue}>{item.insightScore}</Text>
                {showInfo && (
                  <TouchableOpacity
                    style={styles.insightTooltip}
                    onPress={(e) => {
                      e.stopPropagation();
                      toggleInsightInfo(item.id);
                    }}
                    activeOpacity={1}
                  >
                    <Text style={styles.tooltipText}>{t('insightScoreInfo')}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Premium Upgrade Prompt */}
            {!isPremiumUser && (
              <TouchableOpacity
                style={styles.upgradePrompt}
                onPress={(e) => {
                  e.stopPropagation();
                  router.push('/premium');
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="lock-closed" size={14} color={COLORS.accent.gold} />
                <Text style={styles.upgradeText}>{t('upgradeForVisualization')}</Text>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>{t('journal')}</Text>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setShowFavorites(!showFavorites)}
            >
              <Heart
                size={24}
                color={showFavorites ? COLORS.accent.gold : COLORS.text.primary}
                fill={showFavorites ? COLORS.accent.gold : 'none'}
              />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Search size={20} color={COLORS.text.tertiary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={t('searchDreams')}
              placeholderTextColor={COLORS.text.tertiary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Filter Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterPills}
            style={styles.filterPillsContainer}
          >
            {FILTER_OPTIONS.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterPill,
                  activeFilter === filter.id && {
                    backgroundColor: filter.color,
                  }
                ]}
                onPress={() => setActiveFilter(filter.id)}
              >
                <Text style={[
                  styles.filterPillText,
                  activeFilter === filter.id && { color: COLORS.text.button }
                ]}>
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Dream List */}
          <FlatList
            data={filteredDreams}
            renderItem={renderDreamCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={filteredDreams.length === 0 ? styles.emptyListContent : styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <BookOpen size={64} color={COLORS.text.tertiary} />
                <Text style={styles.emptyTitle}>{t('noDreamsYet')}</Text>
                <Text style={styles.emptyText}>
                  {t('startJourney')}
                </Text>
              </View>
            }
          />

          {/* Floating Action Button */}
          <TouchableOpacity
            style={[styles.fab, SHADOWS.button]}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)')}
          >
            <Plus size={28} color={COLORS.text.button} strokeWidth={3} />
          </TouchableOpacity>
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

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.h1,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  filterButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Search Bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(31, 31, 58, 0.6)',
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    marginHorizontal: SPACING.xl,
    marginBottom: 4,
    paddingHorizontal: SPACING.lg,
    height: 50,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.primary,
    fontWeight: TYPOGRAPHY.weights.regular,
  },

  // Filter Pills
  filterPillsContainer: {
    marginBottom: 4,
    height: 50,
  },
  filterPills: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.xl,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  filterPill: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(31, 31, 58, 0.6)',
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  filterPillText: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.primary,
  },

  // List
  listContent: {
    paddingHorizontal: SPACING.xl,
    paddingTop: 4,
    paddingBottom: 100,
  },
  emptyListContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    justifyContent: 'center',
  },

  // Month Header
  monthHeader: {
    alignItems: 'center',
    marginBottom: 4,
  },
  monthText: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.tertiary,
    letterSpacing: 2,
  },

  // Dream Card
  dreamCard: {
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.xl,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    gap: SPACING.xs,
  },
  typeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  typeText: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    letterSpacing: 1,
  },
  dateContainer: {
    alignItems: 'center',
  },
  dateNumber: {
    fontSize: 32,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    lineHeight: 32,
  },
  dateDay: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.tertiary,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  cardDescription: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
    marginBottom: SPACING.md,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    flex: 1,
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 4,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  tagText: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text.secondary,
  },
  personaTag: {
    backgroundColor: `${COLORS.accent.gold}20`,
    borderWidth: 1,
    borderColor: COLORS.accent.gold,
  },
  personaTagText: {
    color: COLORS.accent.gold,
  },
  scoreContainer: {
    alignItems: 'flex-end',
    position: 'relative',
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoIcon: {
    marginLeft: 2,
  },
  scoreLabel: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.tertiary,
  },
  scoreValue: {
    fontSize: TYPOGRAPHY.sizes.h3,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
  },
  insightTooltip: {
    position: 'absolute',
    top: -10,
    right: 0,
    backgroundColor: COLORS.background.card,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    width: 200,
    zIndex: 999,
    elevation: 10,
    ...SHADOWS.card,
  },
  tooltipText: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.tiny * 1.4,
  },
  tapToExpand: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: COLORS.accent.gold,
    fontWeight: TYPOGRAPHY.weights.semibold,
    marginTop: SPACING.xs / 2,
  },
  upgradePrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: `${COLORS.accent.gold}15`,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: `${COLORS.accent.gold}40`,
  },
  upgradeText: {
    fontSize: TYPOGRAPHY.sizes.small,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.accent.gold,
  },

  // Empty State
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.sizes.h2,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.regular,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },

  // Floating Action Button
  fab: {
    position: 'absolute',
    bottom: 80,
    right: SPACING.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.accent.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
