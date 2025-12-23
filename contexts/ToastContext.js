import React, { createContext, useContext, useState, useCallback } from 'react';
import { Animated, StyleSheet, Text, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../constants/theme';

const ToastContext = createContext();

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
};

const { width } = Dimensions.get('window');

export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState(null);
    const [fadeAnim] = useState(new Animated.Value(0));
    const [slideAnim] = useState(new Animated.Value(-100));

    const show = useCallback(({ type = 'info', title, message, duration = 3000 }) => {
        setToast({ type, title, message });

        // Animate in
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                tension: 50,
                friction: 8,
                useNativeDriver: true,
            }),
        ]).start();

        // Auto hide only if duration > 0
        if (duration > 0) {
            setTimeout(() => {
                hide();
            }, duration);
        }
    }, [fadeAnim, slideAnim]);

    const hide = useCallback(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: -100,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start(() => {
            setToast(null);
        });
    }, [fadeAnim, slideAnim]);

    const getIcon = () => {
        switch (toast?.type) {
            case 'success':
                return <CheckCircle size={24} color="#4CAF50" />;
            case 'error':
                return <XCircle size={24} color="#F44336" />;
            case 'warning':
                return <AlertCircle size={24} color="#FF9800" />;
            default:
                return <Info size={24} color={COLORS.accent.gold} />;
        }
    };

    const getGradient = () => {
        switch (toast?.type) {
            case 'success':
                return ['rgba(76, 175, 80, 0.15)', 'rgba(76, 175, 80, 0.05)'];
            case 'error':
                return ['rgba(244, 67, 54, 0.15)', 'rgba(244, 67, 54, 0.05)'];
            case 'warning':
                return ['rgba(255, 152, 0, 0.15)', 'rgba(255, 152, 0, 0.05)'];
            default:
                return ['rgba(255, 215, 0, 0.15)', 'rgba(255, 215, 0, 0.05)'];
        }
    };

    return (
        <ToastContext.Provider value={{ show, hide }}>
            {children}
            {toast && (
                <Animated.View
                    style={[
                        styles.toastContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    <LinearGradient
                        colors={getGradient()}
                        style={styles.toastGradient}
                    >
                        <View style={styles.toastContent}>
                            <View style={styles.iconContainer}>
                                {getIcon()}
                            </View>
                            <View style={styles.textContainer}>
                                {toast.title && (
                                    <Text style={styles.toastTitle}>{toast.title}</Text>
                                )}
                                {toast.message && (
                                    <Text style={styles.toastMessage}>{toast.message}</Text>
                                )}
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>
            )}
        </ToastContext.Provider>
    );
};

const styles = StyleSheet.create({
    toastContainer: {
        position: 'absolute',
        top: 60,
        left: SPACING.lg,
        right: SPACING.lg,
        zIndex: 99999,
        elevation: 99999, // For Android
    },
    toastGradient: {
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
    },
    toastContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.lg,
        backgroundColor: 'rgba(15, 15, 30, 0.95)',
    },
    iconContainer: {
        marginRight: SPACING.md,
    },
    textContainer: {
        flex: 1,
    },
    toastTitle: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        marginBottom: 2,
    },
    toastMessage: {
        fontSize: TYPOGRAPHY.sizes.sm,
        color: COLORS.text.secondary,
        lineHeight: TYPOGRAPHY.sizes.sm * 1.4,
    },
});
