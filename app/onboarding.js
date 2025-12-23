import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    SafeAreaView,
    FlatList,
    Dimensions,
    Animated,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Video } from 'expo-av';

import { ArrowRight, Check, Sparkles } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../constants/theme';
import { completeOnboarding } from '../utils/onboarding';
import { getCurrentLanguage } from '../utils/i18n';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const ONBOARDING_DATA = [
    {
        id: '1',
        image: require('../assets/onboarding-bg1.png'),
        headline: 'Rüyalarını Anlamlandır',
        headlineEn: 'Understand Your Dreams',
        subtitle: 'DreamSight, yapay zekayla rüyalarının sembollerini ve duygularını derinlemesine yorumlar.',
        subtitleEn: 'DreamSight uses AI to deeply interpret the symbols and emotions in your dreams.',
        buttonText: 'Devam Et',
        buttonTextEn: 'Continue',
        showFeatures: false,
    },
    {
        id: '2',
        image: require('../assets/onboarding-bg2.png'),
        headline: 'Bilinçaltını Keşfet',
        headlineEn: 'Explore Your Subconscious',
        subtitle: 'Sınırsız yorum, görselleştirme ve kişisel içgörüler.',
        subtitleEn: 'Unlimited interpretations, visualizations, and personal insights.',
        buttonText: 'Ücretsiz Denemeye Başla',
        buttonTextEn: 'Start Free Trial',
        showFeatures: true,
        features: [
            {
                textTr: 'Sınırsız AI rüya yorumu',
                textEn: 'Unlimited AI dream interpretation',
            },
            {
                textTr: 'Rüyalarını AI ile görselleştir',
                textEn: 'Visualize dreams with AI',
            },
            {
                textTr: 'Duygu ve sembol takibi',
                textEn: 'Emotion and symbol tracking',
            },
            {
                textTr: 'AI ile rüya sohbeti',
                textEn: 'Chat with AI about dreams',
            },
        ],
        footer: '7 gün ücretsiz • İstediğin zaman iptal',
        footerEn: '7 days free • Cancel anytime',
    },
];

export default function OnboardingScreen() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);
    const scrollX = useRef(new Animated.Value(0)).current;
    const lang = getCurrentLanguage();

    const handleNext = () => {
        if (currentIndex < ONBOARDING_DATA.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: currentIndex + 1,
                animated: true,
            });
        } else {
            // On last screen (second screen), show premium
            handleShowPremium();
        }
    };

    const handleShowPremium = async () => {
        await completeOnboarding();
        router.push('/premium?returnTo=/(tabs)');
    };

    const handleGetStarted = async () => {
        await completeOnboarding();
        router.replace('/(tabs)');
    };

    const renderDots = () => {
        return (
            <View style={styles.dotsContainer}>
                {ONBOARDING_DATA.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentIndex === index && styles.dotActive,
                        ]}
                    />
                ))}
            </View>
        );
    };

    const renderItem = ({ item }) => {
        return (
            <View style={styles.slide}>
                {/* Top Section: Video or Image */}
                <View style={[
                    styles.imageSection,
                    item.id === '1' ? styles.imageSectionLarge : styles.imageSectionNormal
                ]}>
                    {item.id === '1' ? (
                        // First screen: Video
                        <>
                            <Video
                                source={require('../assets/Dream_Animation_Generation.mp4')}
                                style={styles.backgroundImage}
                                resizeMode="cover"
                                shouldPlay
                                isLooping
                                isMuted
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(15, 10, 30, 0.5)', '#0F0A1E']}
                                locations={[0, 0.6, 1]}
                                style={styles.imageGradient}
                            />
                        </>
                    ) : (
                        // Second screen: Static image
                        <>
                            <Image
                                source={item.image}
                                style={styles.backgroundImage}
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(15, 10, 30, 0.3)', '#0F0A1E']}
                                locations={[0, 0.7, 1]}
                                style={styles.imageGradient}
                            />
                        </>
                    )}
                </View>

                {/* Bottom Section: Solid Color Card */}
                <View style={styles.contentSection}>
                    <LinearGradient
                        colors={['#0F0A1E', '#1A1230']}
                        style={styles.contentGradient}
                    >
                        <SafeAreaView style={styles.safeArea}>
                            <View style={styles.content}>
                                {/* Progress Dots */}
                                {renderDots()}

                                {/* Text Content */}
                                <View style={styles.textContainer}>
                                    <Text style={styles.headline}>
                                        {lang === 'tr' ? item.headline : item.headlineEn}
                                    </Text>

                                    {/* Optional Star Icon for Screen 1 */}
                                    {!item.showFeatures && (
                                        <View style={styles.starContainer}>
                                            <Sparkles size={20} color={COLORS.accent.gold} />
                                        </View>
                                    )}

                                    <Text style={styles.subtitle}>
                                        {lang === 'tr' ? item.subtitle : item.subtitleEn}
                                    </Text>

                                    {/* Features List (Screen 2 only) */}
                                    {item.showFeatures && (
                                        <View style={styles.featuresWrapper}>
                                            <View style={styles.featuresCard}>
                                                {item.features.map((feature, index) => (
                                                    <View key={index} style={styles.featureItem}>
                                                        <Check size={18} color={COLORS.accent.gold} strokeWidth={3} />
                                                        <Text style={styles.featureText}>
                                                            {lang === 'tr' ? feature.textTr : feature.textEn}
                                                        </Text>
                                                    </View>
                                                ))}
                                            </View>
                                        </View>
                                    )}
                                </View>

                                {/* Button */}
                                <TouchableOpacity
                                    style={[
                                        styles.button,
                                        item.showFeatures && styles.buttonGlow,
                                    ]}
                                    onPress={handleNext}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.buttonText}>
                                        {lang === 'tr' ? item.buttonText : item.buttonTextEn}
                                    </Text>
                                    <ArrowRight size={20} color={COLORS.background.dark} />
                                </TouchableOpacity>

                                {/* Footer (Screen 2 only) */}
                                {item.showFeatures && (
                                    <Text style={styles.footer}>
                                        {lang === 'tr' ? item.footer : item.footerEn}
                                    </Text>
                                )}
                            </View>
                        </SafeAreaView>
                    </LinearGradient>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Animated.FlatList
                ref={flatListRef}
                data={ONBOARDING_DATA}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                    { useNativeDriver: false }
                )}
                onMomentumScrollEnd={(event) => {
                    const index = Math.round(
                        event.nativeEvent.contentOffset.x / SCREEN_WIDTH
                    );
                    setCurrentIndex(index);
                }}
                scrollEventThrottle={16}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    slide: {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
    },
    imageSection: {
        width: SCREEN_WIDTH,
    },
    imageSectionLarge: {
        height: SCREEN_HEIGHT * 0.6,
    },
    imageSectionNormal: {
        height: SCREEN_HEIGHT * 0.45,
    },
    backgroundImage: {
        width: '100%',
        height: '100%',
    },
    imageGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '30%',
    },
    contentSection: {
        flex: 1,
    },
    contentGradient: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: SPACING.xxl,
        paddingBottom: SPACING.xl,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.sm,
        paddingTop: SPACING.lg,
        marginBottom: SPACING.lg,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    dotActive: {
        backgroundColor: COLORS.accent.gold,
        width: 24,
    },
    textContainer: {
        marginBottom: SPACING.lg,
        marginTop: SPACING.xxl,
        alignItems: 'center',
    },
    headline: {
        fontSize: 36,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: SPACING.sm,
        letterSpacing: 0.5,
    },
    starContainer: {
        marginVertical: SPACING.sm,
    },
    subtitle: {
        fontSize: 16,
        color: '#B9B3C6',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: SPACING.md,
        marginTop: SPACING.sm,
    },
    featuresWrapper: {
        width: '100%',
        marginTop: SPACING.md,
    },
    featuresCard: {
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        backgroundColor: 'rgba(30, 20, 50, 0.6)',
        borderWidth: 1,
        borderColor: 'rgba(185, 179, 198, 0.2)',
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
        marginBottom: SPACING.sm,
    },
    featureText: {
        fontSize: 16,
        color: COLORS.text.primary,
        flex: 1,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        paddingVertical: SPACING.lg,
        paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.pill,
        backgroundColor: COLORS.accent.gold,
        marginBottom: SPACING.md,
    },
    buttonGlow: {
        shadowColor: COLORS.accent.gold,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 20,
        elevation: 10,
    },
    buttonText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.background.dark,
        letterSpacing: 1,
    },
    footer: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.5)',
        textAlign: 'center',
        marginTop: SPACING.sm,
    },
});
