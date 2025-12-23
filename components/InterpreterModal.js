/**
 * Interpreter Modal Component
 * 
 * Displays a modal for selecting dream interpretation persona.
 * Features a 3x3 grid of persona cards with animations and floating stars.
 * 
 * @module components/InterpreterModal
 */

import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
    ScrollView,
    Pressable,
} from 'react-native';
import PropTypes from 'prop-types';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Brain, Moon, Sparkles, Globe } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { t } from '../utils/i18n';

const { width, height } = Dimensions.get('window');

// Animated star component
const FloatingStar = ({ delay = 0, duration = 3000 }) => {
    const translateY = useRef(new Animated.Value(0)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animate = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.parallel([
                        Animated.timing(translateY, {
                            toValue: -30,
                            duration: duration,
                            delay: delay,
                            useNativeDriver: true,
                        }),
                        Animated.timing(opacity, {
                            toValue: 1,
                            duration: duration / 2,
                            delay: delay,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.parallel([
                        Animated.timing(translateY, {
                            toValue: 0,
                            duration: duration,
                            useNativeDriver: true,
                        }),
                        Animated.timing(opacity, {
                            toValue: 0,
                            duration: duration / 2,
                            useNativeDriver: true,
                        }),
                    ]),
                ])
            ).start();
        };

        animate();
    }, []);

    return (
        <Animated.View
            style={[
                styles.star,
                {
                    transform: [{ translateY }],
                    opacity,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                },
            ]}
        >
            <Ionicons name="sparkles" size={12} color={COLORS.accent.gold} />
        </Animated.View>
    );
};

export default function InterpreterModal({ visible, onClose, selectedPersona, onSelectPersona }) {
    const [localSelection, setLocalSelection] = useState(selectedPersona);
    const slideAnim = useRef(new Animated.Value(height)).current;
    const backdropOpacity = useRef(new Animated.Value(0)).current;

    // Persona definitions with icons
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
            icon: Sparkles,
            label: t('kabbalisticWisdom'),
            description: t('kabbalisticWisdomDesc'),
            color: '#6B9BD1',
        },
        {
            id: 'shamanic',
            icon: Sparkles,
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
            icon: Brain,
            label: t('vedicInsight'),
            description: t('vedicInsightDesc'),
            color: '#F4A460',
        },
    ];

    useEffect(() => {
        if (visible) {
            setLocalSelection(selectedPersona);
            Animated.parallel([
                Animated.spring(slideAnim, {
                    toValue: 0,
                    useNativeDriver: true,
                    tension: 65,
                    friction: 11,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: height,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleSelect = (personaId) => {
        setLocalSelection(personaId);
    };

    const handleConfirm = () => {
        onSelectPersona(localSelection);
        onClose();
    };

    const handleBackdropPress = () => {
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <View style={styles.modalContainer}>
                {/* Animated Backdrop */}
                <Pressable style={StyleSheet.absoluteFill} onPress={handleBackdropPress}>
                    <Animated.View
                        style={[
                            styles.backdrop,
                            {
                                opacity: backdropOpacity,
                            },
                        ]}
                    >
                        <BlurView intensity={20} style={StyleSheet.absoluteFill} tint="dark" />
                    </Animated.View>
                </Pressable>

                {/* Floating Stars Background */}
                <View style={styles.starsContainer} pointerEvents="none">
                    {[...Array(15)].map((_, i) => (
                        <FloatingStar key={i} delay={i * 200} duration={3000 + Math.random() * 2000} />
                    ))}
                </View>

                {/* Modal Content */}
                <Animated.View
                    style={[
                        styles.modalContent,
                        {
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    {/* Nebula Gradient Background */}
                    <LinearGradient
                        colors={['rgba(157, 80, 187, 0.15)', 'rgba(91, 159, 237, 0.15)', 'rgba(94, 232, 223, 0.15)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />

                    <BlurView intensity={40} tint="dark" style={styles.blurContainer}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text style={styles.modalTitle}>{t('chooseGuide')}</Text>
                            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                <Ionicons name="close" size={24} color={COLORS.text.primary} />
                            </TouchableOpacity>
                        </View>

                        {/* 3x3 Grid */}
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.scrollContent}
                        >
                            <View style={styles.grid}>
                                {personas.map((persona) => {
                                    const IconComponent = persona.icon;
                                    const isSelected = localSelection === persona.id;

                                    return (
                                        <PersonaCard
                                            key={persona.id}
                                            persona={persona}
                                            isSelected={isSelected}
                                            onPress={() => handleSelect(persona.id)}
                                            IconComponent={IconComponent}
                                        />
                                    );
                                })}
                            </View>

                            {/* Confirm Button */}
                            <TouchableOpacity
                                style={[styles.confirmButton, SHADOWS.button]}
                                onPress={handleConfirm}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={[COLORS.accent.gold, '#FFB800']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.confirmGradient}
                                >
                                    <Ionicons name="checkmark-circle" size={20} color={COLORS.text.button} />
                                    <Text style={styles.confirmButtonText}>{t('startWithGuide')}</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </ScrollView>
                    </BlurView>
                </Animated.View>
            </View>
        </Modal>
    );
}

// Persona Card Component with animations
function PersonaCard({ persona, isSelected, onPress, IconComponent }) {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isSelected) {
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1.05,
                    useNativeDriver: true,
                    tension: 50,
                    friction: 7,
                }),
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(glowAnim, {
                            toValue: 1,
                            duration: 1000,
                            useNativeDriver: false,
                        }),
                        Animated.timing(glowAnim, {
                            toValue: 0,
                            duration: 1000,
                            useNativeDriver: false,
                        }),
                    ])
                ),
            ]).start();
        } else {
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    useNativeDriver: true,
                }),
            ]).start();
            glowAnim.setValue(0);
        }
    }, [isSelected]);

    const glowColor = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(255, 229, 0, 0)', 'rgba(255, 229, 0, 0.6)'],
    });

    return (
        <Animated.View
            style={[
                styles.cardWrapper,
                {
                    transform: [{ scale: scaleAnim }],
                },
            ]}
        >
            <TouchableOpacity
                style={[
                    styles.personaCard,
                    isSelected && styles.personaCardSelected,
                ]}
                onPress={onPress}
                activeOpacity={0.7}
            >
                {/* Glow effect for selected card */}
                {isSelected && (
                    <Animated.View
                        style={[
                            styles.glowEffect,
                            {
                                shadowColor: glowColor,
                            },
                        ]}
                    />
                )}

                <BlurView intensity={30} tint="dark" style={styles.cardBlur}>
                    <LinearGradient
                        colors={
                            isSelected
                                ? [`${persona.color}30`, `${persona.color}10`]
                                : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.cardGradient}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: `${persona.color}20` }]}>
                            <IconComponent size={32} color={persona.color} />
                        </View>
                        <Text style={styles.cardTitle} numberOfLines={2}>
                            {persona.label}
                        </Text>
                        <Text style={styles.cardDescription} numberOfLines={2}>
                            {persona.description}
                        </Text>

                        {isSelected && (
                            <View style={[styles.checkmark, { backgroundColor: persona.color }]}>
                                <Ionicons name="checkmark" size={16} color={COLORS.text.button} />
                            </View>
                        )}
                    </LinearGradient>
                </BlurView>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    starsContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 1,
    },
    star: {
        position: 'absolute',
    },
    modalContent: {
        height: height * 0.85,
        borderTopLeftRadius: RADIUS.xl,
        borderTopRightRadius: RADIUS.xl,
        overflow: 'hidden',
        zIndex: 2,
    },
    blurContainer: {
        flex: 1,
        borderTopLeftRadius: RADIUS.xl,
        borderTopRightRadius: RADIUS.xl,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.xl,
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.lg,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    modalTitle: {
        fontSize: TYPOGRAPHY.sizes.h2,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        letterSpacing: 0.5,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: SPACING.xl,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.md,
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    cardWrapper: {
        width: '31%',
        aspectRatio: 0.85,
    },
    personaCard: {
        flex: 1,
        borderRadius: RADIUS.lg,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    personaCardSelected: {
        borderColor: COLORS.accent.gold,
        borderWidth: 2,
    },
    glowEffect: {
        position: 'absolute',
        top: -10,
        left: -10,
        right: -10,
        bottom: -10,
        borderRadius: RADIUS.lg,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 20,
        elevation: 10,
    },
    cardBlur: {
        flex: 1,
        borderRadius: RADIUS.lg,
    },
    cardGradient: {
        flex: 1,
        padding: SPACING.md,
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.xs,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    cardTitle: {
        fontSize: TYPOGRAPHY.sizes.tiny,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        textAlign: 'center',
        lineHeight: TYPOGRAPHY.sizes.tiny * 1.2,
    },
    cardDescription: {
        fontSize: 9,
        color: COLORS.text.tertiary,
        textAlign: 'center',
        lineHeight: 11,
    },
    checkmark: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmButton: {
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        marginTop: SPACING.md,
    },
    confirmGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.lg,
        gap: SPACING.sm,
    },
    confirmButtonText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.button,
    },
});
