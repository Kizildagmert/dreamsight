import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    Modal,
    ActivityIndicator,
    Image,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
    ArrowLeft, Share2, Droplet, DoorOpen, RefreshCw, Heart, MessageCircle, Lock,
    Brain, Moon, Sparkles, Globe, Image as ImageIcon, Bookmark,
    Eye, Bird, Home, Car, Baby, Dog, Cat, Fish, Tree, Flower, Sun, Star,
    Cloud, Zap, Wind, Flame, Mountain, Waves, Key, Crown, Shield, Sword,
    Book, Music, Phone, Camera, Gift, Heart as HeartIcon, Diamond, Coins
} from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useDreams } from '../contexts/DreamContext';
import { interpretDream, getMoodColor, generateDreamImage } from '../services/openai';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';
import { t, useLanguageChange, getCurrentLanguage } from '../utils/i18n';
import { useToast } from '../contexts/ToastContext';

export default function ResultScreen() {
    const toast = useToast();
    const router = useRouter();
    const { currentDream, saveDream, isPremiumUser, isLoadingPremium, setCurrentDream, toggleFavorite, deleteDream } = useDreams();
    const [isSaving, setIsSaving] = useState(false);
    const [showPersonaModal, setShowPersonaModal] = useState(false);
    const [selectedPersonaForReinterpret, setSelectedPersonaForReinterpret] = useState(null);
    const [isReinterpreting, setIsReinterpreting] = useState(false);
    const [isGeneratingImage, setIsGeneratingImage] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false);
    const [isLoadingImage, setIsLoadingImage] = useState(false);
    const [isFavorited, setIsFavorited] = useState(currentDream?.isFavorite || false);
    const [, forceUpdate] = useState(0);

    // Listen for language changes
    useEffect(() => {
        const unsubscribe = useLanguageChange(() => {
            forceUpdate(prev => prev + 1);
        });
    }, []);

    // Check if this is a saved dream (from journal) or a new interpretation
    const isSavedDream = !!currentDream?.id;

    const personas = [
        { id: 'mystic', icon: Sparkles, label: t('mysticGuide'), description: t('mysticGuideDesc'), color: COLORS.accent.gold },
        { id: 'psychological', icon: Brain, label: t('psychologicalAnalysis'), description: t('psychologicalAnalysisDesc'), color: '#9D50BB' },
        { id: 'islamic', icon: Moon, label: t('islamicInterpretation'), description: t('islamicInterpretationDesc'), color: '#5EE8DF' },
        { id: 'cosmic', icon: Globe, label: t('cosmicMessage'), description: t('cosmicMessageDesc'), color: '#5B9FED' },
        { id: 'oracle', icon: Moon, label: t('dreamOracle'), description: t('dreamOracleDesc'), color: '#B8A4E8' },
        { id: 'kabbalistic', icon: Star, label: t('kabbalisticWisdom'), description: t('kabbalisticWisdomDesc'), color: '#6B9BD1' },
        { id: 'shamanic', icon: Zap, label: t('shamanicJourney'), description: t('shamanicJourneyDesc'), color: '#E89B5E' },
        { id: 'tarot', icon: Sparkles, label: t('tarotReading'), description: t('tarotReadingDesc'), color: '#D97FB8' },
        { id: 'vedic', icon: Brain, label: t('vedicInsight'), description: t('vedicInsightDesc'), color: '#F4A460' },
    ];

    // Use current dream if available, otherwise use empty fallback
    const dreamQuote = currentDream?.text || "";

    const interpretation = {
        title: currentDream?.interpretation?.title || "",
        content: currentDream?.interpretation?.content || "",
    };

    const symbols = currentDream?.symbols || [
        {
            id: 1,
            icon: Droplet,
            title: "SU",
            description: "Derin, akan duyguları ve bilinçaltı durumu temsil eder.",
            color: COLORS.accent.blue,
        },
        {
            id: 2,
            icon: DoorOpen,
            title: "KAPI",
            description: "Açılmayı bekleyen bir geçişi veya yeni bir fırsatı simgeler.",
            color: COLORS.accent.gold,
        },
    ];

    // Map symbol names to icons
    const getSymbolIcon = (symbolName) => {
        const name = symbolName?.toUpperCase() || '';

        // Common dream symbols mapping
        const iconMap = {
            'EYE': Eye, 'EYES': Eye, 'GÖZ': Eye,
            'BIRD': Bird, 'KUŞ': Bird, 'OWL': Bird, 'BAYKUŞ': Bird,
            'WATER': Droplet, 'SU': Droplet, 'OCEAN': Waves, 'OKYANUS': Waves, 'SEA': Waves, 'DENİZ': Waves,
            'DOOR': DoorOpen, 'KAPI': DoorOpen, 'GATE': DoorOpen,
            'HOME': Home, 'HOUSE': Home, 'EV': Home,
            'CAR': Car, 'ARABA': Car, 'VEHICLE': Car,
            'BABY': Baby, 'BEBEK': Baby, 'CHILD': Baby, 'ÇOCUK': Baby,
            'DOG': Dog, 'KÖPEK': Dog,
            'CAT': Cat, 'KEDİ': Cat,
            'FISH': Fish, 'BALIK': Fish,
            'TREE': Tree, 'AĞAÇ': Tree,
            'FLOWER': Flower, 'ÇİÇEK': Flower,
            'SUN': Sun, 'GÜNEŞ': Sun,
            'STAR': Star, 'YILDIZ': Star,
            'MOON': Moon, 'AY': Moon,
            'CLOUD': Cloud, 'BULUT': Cloud,
            'LIGHTNING': Zap, 'ŞIMŞEK': Zap, 'THUNDER': Zap,
            'WIND': Wind, 'RÜZGAR': Wind,
            'FIRE': Flame, 'ATEŞ': Flame, 'FLAME': Flame,
            'MOUNTAIN': Mountain, 'DAĞ': Mountain,
            'KEY': Key, 'ANAHTAR': Key,
            'CROWN': Crown, 'TAHT': Crown, 'KING': Crown,
            'SHIELD': Shield, 'KALKAN': Shield,
            'SWORD': Sword, 'KILIÇ': Sword,
            'BOOK': Book, 'KİTAP': Book,
            'MUSIC': Music, 'MÜZİK': Music,
            'PHONE': Phone, 'TELEFON': Phone,
            'CAMERA': Camera, 'KAMERA': Camera,
            'GIFT': Gift, 'HEDİYE': Gift,
            'HEART': HeartIcon, 'KALP': HeartIcon, 'LOVE': HeartIcon, 'AŞK': HeartIcon,
            'DIAMOND': Diamond, 'ELMAS': Diamond,
            'MONEY': Coins, 'PARA': Coins, 'COIN': Coins,
        };

        // Try to find matching icon
        for (const [key, icon] of Object.entries(iconMap)) {
            if (name.includes(key)) {
                return icon;
            }
        }

        // Default to sparkles
        return Sparkles;
    };

    const analysisData = {
        id: currentDream?.id || "DR-" + Date.now(),
        confidence: currentDream?.confidence || "94%",
    };

    const handleReinterpret = async (personaId) => {
        if (!isSavedDream || isReinterpreting) return;

        // Premium check - free users cannot re-interpret
        if (!isPremiumUser) {
            setShowPersonaModal(false);
            setSelectedPersonaForReinterpret(null);
            router.push('/premium');
            return;
        }

        // Don't close modal yet - keep it open to show loading state
        setIsReinterpreting(true);

        // Show loading toast
        toast.show({
            type: 'info',
            title: t('reinterpreting'),
            message: t('creatingNewInterpretation'),
            duration: 0, // Don't auto-hide
        });

        try {
            const aiResponse = await interpretDream(currentDream.text, personaId);

            // Get current language for date formatting
            const currentLang = getCurrentLanguage();
            const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';

            // Get persona info for badge
            const selectedPersona = personas.find(p => p.id === personaId);
            const personaLabel = selectedPersona ? selectedPersona.label : currentDream.persona || 'Mystic Guide';
            const personaColor = selectedPersona ? selectedPersona.color : COLORS.accent.gold;

            console.log('🎭 Reinterpret Debug:', {
                personaId,
                selectedPersona: selectedPersona?.id,
                personaLabel,
                personaColor,
                currentPersona: currentDream.persona
            });

            // Create NEW dream entry (not update existing)
            const newDream = {
                text: currentDream.text,
                title: currentDream.title,
                description: currentDream.text, // For journal card preview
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
                confidence: aiResponse.confidence || currentDream.confidence || '94%',
                date: new Date().getDate().toString(),
                day: new Date().toLocaleDateString(locale, { weekday: 'short' }).toUpperCase(),
                month: new Date().toLocaleDateString(locale, { month: 'long', year: 'numeric' }).toUpperCase(),
                mood: aiResponse.mood,
                type: aiResponse.category || currentDream.type,
                typeBadgeColor: getMoodColor(aiResponse.mood),
                tags: aiResponse.symbols.map(s => s.name),
                insightScore: aiResponse.insightScore || currentDream.insightScore || 94,
                persona: personaLabel, // Use persona label for badge
                personaColor: personaColor, // Add persona color for badge
            };

            console.log('💾 Before saveDream:', {
                persona: newDream.persona,
                type: newDream.type,
                mood: newDream.mood
            });

            // Save as NEW dream to journal
            const savedDream = await saveDream(newDream);

            console.log('✅ After saveDream:', {
                persona: savedDream.persona,
                type: savedDream.type,
                mood: savedDream.mood,
                id: savedDream.id
            });

            // Update current dream in context
            setCurrentDream(savedDream);

            // Close modal after successful save
            setShowPersonaModal(false);

            // Hide loading toast and show success
            toast.show({
                type: 'success',
                title: t('reinterpretSuccess'),
                message: t('newInterpretationSaved'),
                duration: 2000,
            });

            // Navigate to journal after short delay
            setTimeout(() => {
                router.push('/(tabs)/journal');
            }, 500);
        } catch (error) {
            console.error('Error reinterpreting dream:', error);

            // Close modal on error
            setShowPersonaModal(false);

            // Hide loading toast and show error
            toast.show({
                type: 'error',
                title: 'Error',
                message: 'Failed to reinterpret dream. Please try again.',
                duration: 3000
            });
        } finally {
            setIsReinterpreting(false);
            setSelectedPersonaForReinterpret(null);
        }
    };

    const handleConfirmReinterpret = () => {
        if (selectedPersonaForReinterpret) {
            handleReinterpret(selectedPersonaForReinterpret);
        }
    };
    const handleFavorite = async () => {
        if (!isSavedDream) return;

        try {
            const newFavoriteStatus = await toggleFavorite(currentDream.id);
            setIsFavorited(newFavoriteStatus);

            setCurrentDream({
                ...currentDream,
                isFavorite: newFavoriteStatus,
            });

            toast.show({
                type: 'success',
                title: t('success') || 'Success',
                message: newFavoriteStatus ? t('addedToFavorites') : t('removedFromFavorites')
            });
        } catch (error) {
            toast.show({
                type: 'error',
                title: t('error') || 'Error',
                message: t('favoriteFailed') || 'Failed to update favorite'
            });
        }
    };

    const handleSaveToJournal = async () => {
        if (isSaving) return;

        setIsSaving(true);
        try {
            // Generate a title from the first 50 characters
            const title = dreamQuote.length > 50
                ? dreamQuote.substring(0, 50) + '...'
                : dreamQuote;

            // Get current language for date formatting
            const currentLang = getCurrentLanguage();
            const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';

            const dreamData = {
                text: dreamQuote,
                title: title,
                description: dreamQuote, // For journal card preview
                interpretation: interpretation,
                symbols: symbols,
                confidence: analysisData.confidence,
                date: new Date().getDate().toString(),
                day: new Date().toLocaleDateString(locale, { weekday: 'short' }).toUpperCase(),
                month: new Date().toLocaleDateString(locale, { month: 'long', year: 'numeric' }).toUpperCase(),
                type: currentDream?.type || 'LUCID',
                typeBadgeColor: currentDream?.typeBadgeColor || COLORS.tags.lucid,
                tags: symbols.map(s => s.title),
                insightScore: currentDream?.insightScore || parseInt(analysisData.confidence) || 94,
                persona: currentDream?.persona || 'mystic',
            };

            const savedDream = await saveDream(dreamData);
            setCurrentDream(savedDream);

            // Navigate to journal tab
            router.replace('/(tabs)/journal');
        } catch (error) {
            toast.show({ type: 'error', title: t('error'), message: t('dreamSaveFailed') });
            console.error('Error saving dream:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleGenerateImage = async () => {
        // Check if dream is saved first (before premium check)
        if (!isSavedDream) {
            Alert.alert(
                t('saveRequired') || 'Save Required',
                t('saveBeforeVisualize') || 'Please save the dream to your journal before creating a visualization.',
                [{ text: 'OK', style: 'default' }]
            );
            return;
        }

        // Then check premium status
        if (!isPremiumUser) {
            router.push('/premium');
            return;
        }

        if (isGeneratingImage) return;

        setIsGeneratingImage(true);
        try {
            const imageUrl = await generateDreamImage(dreamQuote, interpretation.content);

            // Save image URL to dream
            const updatedDream = {
                ...currentDream,
                imageUrl: imageUrl,
            };

            // Always update currentDream state so image shows in modal
            setCurrentDream(updatedDream);

            // If dream is saved, also save to storage
            if (isSavedDream) {
                await saveDream(updatedDream);
            }

            setShowImageModal(true);
        } catch (error) {
            console.error('Error generating image:', error);
            toast.show({ type: 'error', title: 'Hata', message: 'Görsel oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.' });
        } finally {
            setIsGeneratingImage(false);
        }
    };

    const handleDelete = () => {
        if (!isSavedDream) return;

        Alert.alert(
            t('deleteDream') || 'Delete Dream',
            t('deleteDreamConfirm') || 'Are you sure you want to delete this dream? This action cannot be undone.',
            [
                {
                    text: t('cancel') || 'Cancel',
                    style: 'cancel'
                },
                {
                    text: t('delete') || 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteDream(currentDream.id);
                            toast.show({
                                type: 'success',
                                title: t('deleted') || 'Deleted',
                                message: t('dreamDeleted') || 'Dream deleted successfully'
                            });
                            router.back();
                        } catch (error) {
                            console.error('Error deleting dream:', error);
                            toast.show({
                                type: 'error',
                                title: t('error'),
                                message: t('deleteFailed') || 'Failed to delete dream'
                            });
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
                <SafeAreaView style={styles.safeArea}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
                            <ArrowLeft size={24} color={COLORS.text.primary} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('dreamInterpretation').toUpperCase()}</Text>
                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            {isSavedDream && (
                                <TouchableOpacity style={styles.headerButton} onPress={handleDelete}>
                                    <Ionicons name="trash-outline" size={24} color={COLORS.text.primary} />
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity style={styles.headerButton}>
                                <Share2 size={24} color={COLORS.text.primary} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Dream Quote */}
                    <View style={styles.quoteContainer}>
                        <Text style={styles.quoteText}>"{dreamQuote}"</Text>
                    </View>

                    {/* Main Interpretation Card with ScrollView */}
                    <View style={[styles.mainCard, SHADOWS.card]}>
                        <LinearGradient
                            colors={['rgba(41, 50, 85, 0.6)', 'rgba(26, 35, 70, 0.8)']}
                            style={styles.cardGradient}
                        >
                            {/* Glassmorphism overlay */}
                            <View style={styles.glassOverlay} />

                            <ScrollView
                                style={styles.interpretationScroll}
                                showsVerticalScrollIndicator={false}
                            >
                                <View style={styles.cardContent}>
                                    <Text style={styles.cardLabel}>{t('dreamInterpretation').toUpperCase()}</Text>
                                    <Text style={styles.cardTitle}>{interpretation.title}</Text>
                                    <Text style={styles.cardDescription}>{interpretation.content}</Text>
                                </View>
                            </ScrollView>
                        </LinearGradient>
                    </View>

                    {/* Symbols Section */}
                    <View style={styles.symbolsSection}>
                        {symbols.map((symbol) => {
                            // Get dynamic icon based on symbol name
                            const IconComponent = getSymbolIcon(symbol.title);

                            return (
                                <View key={symbol.id} style={styles.symbolItem}>
                                    <View style={[styles.symbolIconContainer, { backgroundColor: `${symbol.color || COLORS.accent.gold}20` }]}>
                                        <IconComponent size={32} color={symbol.color || COLORS.accent.gold} strokeWidth={2} />
                                    </View>
                                    <View style={styles.symbolContent}>
                                        <Text style={[styles.symbolTitle, { color: symbol.color || COLORS.accent.gold }]}>
                                            {symbol.title}
                                        </Text>
                                        <Text style={styles.symbolDescription}>
                                            {symbol.description}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                    {/* Analysis Info */}
                    <View style={styles.analysisContainer}>
                        <View style={styles.analysisItem}>
                            <Text style={styles.analysisLabel}>{t('analysisId')}: {analysisData.id}</Text>
                        </View>
                        <View style={styles.analysisDivider}>
                            <TouchableOpacity
                                style={styles.iconButton}
                                onPress={() => isSavedDream && setShowPersonaModal(true)}
                                disabled={!isSavedDream || isReinterpreting}
                            >
                                {isReinterpreting ? (
                                    <ActivityIndicator size="small" color={COLORS.text.secondary} />
                                ) : (
                                    <RefreshCw size={20} color={isSavedDream ? COLORS.text.secondary : COLORS.text.tertiary} />
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.iconButton}
                                onPress={handleFavorite}
                                disabled={!isSavedDream}
                            >
                                <Heart
                                    size={20}
                                    color={isFavorited ? COLORS.accent.gold : COLORS.text.secondary}
                                    fill={isFavorited ? COLORS.accent.gold : 'none'}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.analysisItem}>
                            <Text style={styles.analysisLabel}>{t('reliability')}: {analysisData.confidence}</Text>
                        </View>
                    </View>

                    {/* Visualize Dream Button */}
                    {currentDream?.imageUrl ? (
                        <TouchableOpacity
                            style={[styles.visualizeButton, styles.visualizeButtonGlow, SHADOWS.button]}
                            activeOpacity={0.8}
                            onPress={() => {
                                setIsLoadingImage(true);
                                setShowImageModal(true);
                            }}
                        >
                            <ImageIcon size={24} color={COLORS.text.button} />
                            <Text style={styles.visualizeButtonText}>VIEW VISUALIZATION</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            style={[
                                styles.visualizeButton,
                                styles.visualizeButtonGlow,
                                !isPremiumUser && styles.lockedButton,
                                SHADOWS.button
                            ]}
                            activeOpacity={0.8}
                            onPress={handleGenerateImage}
                            disabled={isGeneratingImage}
                        >
                            {isGeneratingImage ? (
                                <ActivityIndicator size="small" color={COLORS.text.button} />
                            ) : (
                                <>
                                    <ImageIcon size={24} color={isPremiumUser ? COLORS.text.button : COLORS.text.button} />
                                    <Text style={styles.visualizeButtonText}>
                                        {isGeneratingImage ? t('generating').toUpperCase() : 'CREATE AI GENERATED IMAGE'}
                                    </Text>
                                    {!isPremiumUser && (
                                        <View style={styles.lockBadge}>
                                            <Lock size={16} color={COLORS.text.button} />
                                        </View>
                                    )}
                                </>
                            )}
                        </TouchableOpacity>
                    )}

                    {/* Save to Journal or Chat Button */}
                    {isSavedDream ? (
                        // Saved dream - show chat button (locked for free users)
                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                !isPremiumUser && styles.lockedButton,
                                SHADOWS.button
                            ]}
                            activeOpacity={0.8}
                            onPress={() => {
                                console.log('Chat button pressed, isPremiumUser:', isPremiumUser);
                                console.log('Current dream:', currentDream);
                                if (!isPremiumUser) {
                                    console.log('Navigating to premium...');
                                    router.push('/premium');
                                } else {
                                    console.log('Navigating to chat...');
                                    // Use setTimeout to ensure navigation happens
                                    setTimeout(() => {
                                        router.push('/chat');
                                    }, 100);
                                }
                            }}
                        >
                            <MessageCircle size={20} color={COLORS.text.button} />
                            <Text style={styles.saveButtonText}>{t('chatWithDream').toUpperCase()}</Text>
                            {!isPremiumUser && (
                                <View style={styles.lockBadge}>
                                    <Lock size={16} color={COLORS.text.button} />
                                </View>
                            )}
                        </TouchableOpacity>
                    ) : (
                        // New dream - show save button
                        <TouchableOpacity
                            style={[styles.saveButton, SHADOWS.button]}
                            activeOpacity={0.8}
                            onPress={handleSaveToJournal}
                            disabled={isSaving}
                        >
                            <Bookmark size={20} color={COLORS.text.button} fill={COLORS.text.button} />
                            <Text style={styles.saveButtonText}>
                                {isSaving ? t('saving').toUpperCase() : t('saveToJournal').toUpperCase()}
                            </Text>
                        </TouchableOpacity>
                    )}
                </SafeAreaView>
            </LinearGradient>

            {/* Persona Selection Modal - PREMIUM */}
            <Modal
                visible={showPersonaModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowPersonaModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <LinearGradient
                        colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.9)']}
                        style={styles.modalGradient}
                    >
                        {/* Floating Stars Background */}
                        <View style={styles.modalStarsContainer} pointerEvents="none">
                            {[...Array(10)].map((_, i) => (
                                <View
                                    key={i}
                                    style={[
                                        styles.modalStar,
                                        {
                                            left: `${Math.random() * 100}%`,
                                            top: `${Math.random() * 100}%`,
                                            opacity: 0.3 + Math.random() * 0.4,
                                        },
                                    ]}
                                >
                                    <Sparkles size={8} color={COLORS.accent.gold} />
                                </View>
                            ))}
                        </View>

                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>{t('reinterpretYourDream')}</Text>
                                <Text style={styles.modalSubtitle}>
                                    {t('chooseDifferentGuide')}
                                </Text>
                                <TouchableOpacity
                                    style={styles.modalCloseIcon}
                                    onPress={() => {
                                        setShowPersonaModal(false);
                                        setSelectedPersonaForReinterpret(null);
                                    }}
                                >
                                    <Ionicons name="close" size={24} color={COLORS.text.primary} />
                                </TouchableOpacity>
                            </View>

                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={styles.modalScrollContent}
                            >
                                <View style={styles.personaGrid}>
                                    {personas.map((persona) => {
                                        const IconComponent = persona.icon;
                                        const isLocked = !isPremiumUser;
                                        const isSelected = selectedPersonaForReinterpret === persona.id;

                                        return (
                                            <TouchableOpacity
                                                key={persona.id}
                                                style={styles.personaGridCard}
                                                onPress={() => setSelectedPersonaForReinterpret(persona.id)}
                                                activeOpacity={0.7}
                                            >
                                                <LinearGradient
                                                    colors={[
                                                        isSelected ? `${persona.color}30` : `${persona.color}15`,
                                                        isSelected ? `${persona.color}20` : `${persona.color}08`,
                                                    ]}
                                                    style={[
                                                        styles.personaCardGradient,
                                                        isSelected && styles.personaCardSelected,
                                                    ]}
                                                >
                                                    <View style={[styles.personaCardIconContainer, { backgroundColor: `${persona.color}20` }]}>
                                                        <IconComponent size={32} color={persona.color} />
                                                    </View>
                                                    <Text style={styles.personaCardTitle} numberOfLines={2}>
                                                        {persona.label}
                                                    </Text>
                                                    <Text style={styles.personaCardDescription} numberOfLines={2}>
                                                        {persona.description}
                                                    </Text>
                                                    {isLocked && (
                                                        <View style={styles.lockIconBadge}>
                                                            <Lock size={14} color={COLORS.text.tertiary} />
                                                        </View>
                                                    )}
                                                    {isSelected && (
                                                        <View style={styles.selectedCheckmark}>
                                                            <Sparkles size={16} color={COLORS.accent.gold} />
                                                        </View>
                                                    )}
                                                </LinearGradient>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>
                            </ScrollView>

                            <TouchableOpacity
                                style={[
                                    styles.modalCloseButton,
                                    selectedPersonaForReinterpret && styles.modalConfirmButton
                                ]}
                                onPress={() => {
                                    if (selectedPersonaForReinterpret) {
                                        handleConfirmReinterpret();
                                    } else {
                                        setShowPersonaModal(false);
                                    }
                                }}
                                disabled={isReinterpreting}
                            >
                                <Text style={[
                                    styles.modalCloseText,
                                    selectedPersonaForReinterpret && styles.modalConfirmText
                                ]}>
                                    {selectedPersonaForReinterpret ? t('reinterpretButton') : t('cancel')}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Loading Overlay */}
                        {isReinterpreting && (
                            <View style={styles.loadingOverlay}>
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color={COLORS.accent.gold} />
                                    <Text style={styles.loadingText}>{t('creatingInterpretation')}</Text>
                                </View>
                            </View>
                        )}
                    </LinearGradient>
                </View>
            </Modal>

            {/* Dream Image Modal */}
            <Modal
                visible={showImageModal}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    setShowImageModal(false);
                    setIsLoadingImage(false);
                }}
            >
                <View style={styles.imageModalOverlay}>
                    <SafeAreaView style={{ flex: 1 }}>
                        <TouchableOpacity
                            style={styles.imageModalBackground}
                            activeOpacity={1}
                            onPress={() => {
                                setShowImageModal(false);
                                setIsLoadingImage(false);
                            }}
                        >
                            <View style={styles.imageModalContent}>
                                {currentDream?.imageUrl && (
                                    <>
                                        {isLoadingImage && (
                                            <View style={styles.imageLoadingContainer}>
                                                <ActivityIndicator size="large" color={COLORS.accent.gold} />
                                                <Text style={styles.imageLoadingText}>Loading image...</Text>
                                            </View>
                                        )}
                                        <Image
                                            source={{ uri: currentDream.imageUrl }}
                                            style={[styles.dreamImage, isLoadingImage && styles.dreamImageHidden]}
                                            resizeMode="contain"
                                            onLoad={() => setIsLoadingImage(false)}
                                            onError={() => {
                                                setIsLoadingImage(false);
                                                setShowImageModal(false);
                                                toast.show({
                                                    type: 'error',
                                                    title: 'Error',
                                                    message: 'Failed to load image. Please try again.'
                                                });
                                            }}
                                        />
                                    </>
                                )}
                                <TouchableOpacity
                                    style={styles.imageCloseButton}
                                    onPress={() => {
                                        setShowImageModal(false);
                                        setIsLoadingImage(false);
                                    }}
                                >
                                    <Text style={styles.imageCloseText}>{t('close')}</Text>
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    </SafeAreaView>
                </View>
            </Modal>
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
        paddingHorizontal: SPACING.xl,
    },

    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.lg,
    },
    headerButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: TYPOGRAPHY.sizes.small,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        letterSpacing: 2,
    },

    // Dream Quote
    quoteContainer: {
        marginBottom: SPACING.lg,
        paddingHorizontal: SPACING.md,
    },
    quoteText: {
        fontSize: TYPOGRAPHY.sizes.body,
        fontWeight: TYPOGRAPHY.weights.regular,
        color: COLORS.text.secondary,
        fontStyle: 'italic',
        lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
        opacity: 0.8,
    },

    // Main Card
    mainCard: {
        borderRadius: RADIUS.lg,
        marginBottom: SPACING.lg,
        overflow: 'hidden',
        flex: 1,
    },
    interpretationScroll: {
        maxHeight: '100%',
    },
    cardGradient: {
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
        position: 'relative',
    },
    glassOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(10px)',
    },
    cardContent: {
        padding: SPACING.xl,
    },
    cardLabel: {
        fontSize: TYPOGRAPHY.sizes.tiny,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.accent.gold,
        letterSpacing: 1.5,
        marginBottom: SPACING.sm,
    },
    cardTitle: {
        fontSize: TYPOGRAPHY.sizes.h2,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        marginBottom: SPACING.lg,
        lineHeight: TYPOGRAPHY.sizes.h2 * TYPOGRAPHY.lineHeights.tight,
    },
    cardDescription: {
        fontSize: TYPOGRAPHY.sizes.body,
        fontWeight: TYPOGRAPHY.weights.regular,
        color: COLORS.text.secondary,
        lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
    },

    // Symbols Section
    symbolsSection: {
        marginBottom: SPACING.lg,
        gap: SPACING.md,
    },
    symbolItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: SPACING.lg,
    },
    symbolIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    symbolContent: {
        flex: 1,
    },
    symbolTitle: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        letterSpacing: 1,
        marginBottom: SPACING.xs,
    },
    symbolDescription: {
        fontSize: TYPOGRAPHY.sizes.body,
        fontWeight: TYPOGRAPHY.weights.regular,
        color: COLORS.text.secondary,
        lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.normal,
    },

    // Analysis Info
    analysisContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
        paddingHorizontal: SPACING.md,
    },
    analysisItem: {
        flex: 1,
    },
    analysisDivider: {
        flexDirection: 'row',
        gap: SPACING.md,
        paddingHorizontal: SPACING.lg,
    },
    analysisLabel: {
        fontSize: TYPOGRAPHY.sizes.tiny,
        fontWeight: TYPOGRAPHY.weights.regular,
        color: COLORS.text.tertiary,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Save Button
    saveButton: {
        backgroundColor: COLORS.accent.gold,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.lg,
        paddingHorizontal: SPACING.xxl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        position: 'relative',
    },
    lockedButton: {
        backgroundColor: '#6B7280',
    },
    saveButtonText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.semibold,
        color: COLORS.text.button,
        letterSpacing: 1,
    },
    lockBadge: {
        position: 'absolute',
        right: SPACING.lg,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Modal Styles - PREMIUM
    modalOverlay: {
        flex: 1,
    },
    modalGradient: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalStarsContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
    },
    modalStar: {
        position: 'absolute',
    },
    modalContent: {
        backgroundColor: COLORS.background.card,
        borderTopLeftRadius: RADIUS.xl,
        borderTopRightRadius: RADIUS.xl,
        padding: SPACING.xxl,
        paddingBottom: SPACING.xxxl,
        borderTopWidth: 2,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
        maxHeight: '85%',
    },
    modalHeader: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
        position: 'relative',
    },
    modalCloseIcon: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    modalTitle: {
        fontSize: TYPOGRAPHY.sizes.h2,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: SPACING.xs,
        textShadowColor: COLORS.accent.gold,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
    modalSubtitle: {
        fontSize: TYPOGRAPHY.sizes.small,
        color: COLORS.text.tertiary,
        textAlign: 'center',
    },
    modalScrollContent: {
        paddingBottom: SPACING.md,
    },
    personaGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.lg,
        justifyContent: 'space-between',
    },
    personaGridCard: {
        width: '30%',
        aspectRatio: 0.85,
        borderRadius: RADIUS.lg,
        overflow: 'hidden',
    },
    personaCardGradient: {
        flex: 1,
        padding: SPACING.md,
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: RADIUS.lg,
    },
    personaCardSelected: {
        borderWidth: 2,
        borderColor: COLORS.accent.gold,
        shadowColor: COLORS.accent.gold,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    personaCardIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    personaCardTitle: {
        fontSize: TYPOGRAPHY.sizes.tiny,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: SPACING.xs / 2,
    },
    personaCardDescription: {
        fontSize: 10,
        color: COLORS.text.tertiary,
        textAlign: 'center',
        lineHeight: 12,
    },
    lockIconBadge: {
        position: 'absolute',
        top: SPACING.xs,
        right: SPACING.xs,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedCheckmark: {
        position: 'absolute',
        bottom: SPACING.xs,
        right: SPACING.xs,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCloseButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: RADIUS.lg,
        paddingVertical: SPACING.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginTop: SPACING.lg,
    },
    modalConfirmButton: {
        backgroundColor: COLORS.accent.gold,
        borderColor: COLORS.accent.gold,
    },
    modalCloseText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.secondary,
    },
    modalConfirmText: {
        color: COLORS.text.button,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    loadingContainer: {
        backgroundColor: COLORS.background.card,
        borderRadius: RADIUS.lg,
        padding: SPACING.xxl,
        alignItems: 'center',
        gap: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.accent.gold,
    },
    loadingText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.semibold,
        color: COLORS.text.primary,
        marginTop: SPACING.sm,
    },

    // Visualize Button
    visualizeButton: {
        backgroundColor: COLORS.accent.gold,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.lg,
        paddingHorizontal: SPACING.xl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        marginBottom: SPACING.md,
        position: 'relative',
    },
    visualizeButtonGlow: {
        shadowColor: COLORS.accent.gold,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 20,
        elevation: 12,
    },
    visualizeButtonText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.button,
        letterSpacing: 1,
    },

    // Image Modal Styles
    imageModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.98)',
    },
    imageModalBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageModalContent: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dreamImage: {
        width: '100%',
        aspectRatio: 1024 / 1792, // Portrait format to match DALL-E output
        maxHeight: Dimensions.get('window').height - 120,
        borderRadius: 0,
    },
    dreamImageHidden: {
        opacity: 0,
    },
    imageLoadingContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.md,
    },
    imageLoadingText: {
        fontSize: TYPOGRAPHY.sizes.body,
        fontWeight: TYPOGRAPHY.weights.semibold,
        color: COLORS.text.primary,
        marginTop: SPACING.sm,
    },
    imageCloseButton: {
        position: 'absolute',
        bottom: SPACING.xxxl,
        backgroundColor: COLORS.accent.gold,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.pill,
        ...SHADOWS.button,
    },
    imageCloseText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.button,
    },
});
