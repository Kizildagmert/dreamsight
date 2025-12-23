import React, { useEffect, useRef, memo, useCallback } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { Check, X, AlertCircle } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../constants/theme';

/**
 * Toast Notification Component
 * 
 * Displays animated toast notifications at the top of the screen.
 * Auto-hides after 3 seconds.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {boolean} props.visible - Whether the toast is visible
 * @param {('success'|'error'|'info'|'warning')} [props.type='success'] - Toast type
 * @param {string} props.message - Message to display
 * @param {Function} [props.onHide] - Callback when toast is hidden
 * 
 * @example
 * <Toast
 *   visible={showToast}
 *   type="success"
 *   message="Dream saved successfully!"
 *   onHide={() => setShowToast(false)}
 * />
 */
const Toast = memo(({ visible, type = 'success', message, onHide }) => {
    const translateY = useRef(new Animated.Value(-100)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            // Show toast
            Animated.parallel([
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();

            // Auto hide after 3 seconds
            const timer = setTimeout(() => {
                hideToast();
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [visible]);

    const hideToast = useCallback(() => {
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: -100,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            if (onHide) onHide();
        });
    }, [onHide, translateY, opacity]);

    if (!visible) return null;

    const getIcon = () => {
        switch (type) {
            case 'success':
                return <Check size={24} color="#FFFFFF" />;
            case 'error':
                return <X size={24} color="#FFFFFF" />;
            case 'info':
                return <AlertCircle size={24} color="#FFFFFF" />;
            default:
                return <Check size={24} color="#FFFFFF" />;
        }
    };

    const getBackgroundColor = () => {
        switch (type) {
            case 'success':
                return '#10B981';
            case 'error':
                return '#EF4444';
            case 'info':
                return '#3B82F6';
            default:
                return '#10B981';
        }
    };

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ translateY }],
                    opacity,
                    backgroundColor: getBackgroundColor(),
                },
            ]}
        >
            <View style={styles.iconContainer}>{getIcon()}</View>
            <Text style={styles.message}>{message}</Text>
        </Animated.View>
    );
});

Toast.propTypes = {
    visible: PropTypes.bool.isRequired,
    type: PropTypes.oneOf(['success', 'error', 'info', 'warning']),
    message: PropTypes.string.isRequired,
    onHide: PropTypes.func,
};

Toast.defaultProps = {
    type: 'success',
    onHide: null,
};

export default Toast;

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 60,
        left: SPACING.lg,
        right: SPACING.lg,
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        zIndex: 9999,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    iconContainer: {
        marginRight: SPACING.sm,
    },
    message: {
        flex: 1,
        fontSize: TYPOGRAPHY.sizes.body,
        fontWeight: TYPOGRAPHY.weights.semibold,
        color: '#FFFFFF',
    },
});
