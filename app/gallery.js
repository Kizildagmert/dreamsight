import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    SafeAreaView,
    FlatList,
    Image,
    Modal,
    ActivityIndicator,
    Alert,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Download, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDreams } from '../contexts/DreamContext';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';
import { t } from '../utils/i18n';
import { useToast } from '../contexts/ToastContext';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - SPACING.xl * 3) / 2;

export default function GalleryScreen() {
    const router = useRouter();
    const toast = useToast();
    const { dreams, isPremiumUser } = useDreams();
    const [selectedImage, setSelectedImage] = useState(null);
    const [isDownloading, setIsDownloading] = useState(false);
    const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

    // Get all dreams with images
    const dreamsWithImages = dreams.filter(dream => dream.imageUrl);

    const handleDownload = async (imageUrl) => {
        if (!permissionResponse?.granted) {
            const permission = await requestPermission();
            if (!permission.granted) {
                Alert.alert(
                    t('permissionRequired') || 'Permission Required',
                    t('storagePermissionMessage') || 'Storage permission is required to save images.'
                );
                return;
            }
        }

        setIsDownloading(true);
        try {
            const filename = `dreamsight_${Date.now()}.jpg`;
            const fileUri = FileSystem.cacheDirectory + filename;

            // Download the image using the new API
            const downloadResumable = FileSystem.createDownloadResumable(
                imageUrl,
                fileUri
            );

            const { uri } = await downloadResumable.downloadAsync();

            // Save to media library
            const asset = await MediaLibrary.createAssetAsync(uri);

            // Optionally, create an album
            try {
                const album = await MediaLibrary.getAlbumAsync('DreamSight');
                if (album == null) {
                    await MediaLibrary.createAlbumAsync('DreamSight', asset, false);
                } else {
                    await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
                }
            } catch (albumError) {
                console.log('Album creation skipped:', albumError);
            }

            toast.show({
                type: 'success',
                title: t('downloaded') || 'Downloaded',
                message: t('imageSaved') || 'Image saved to gallery'
            });
        } catch (error) {
            console.error('Error downloading image:', error);
            toast.show({
                type: 'error',
                title: t('error'),
                message: t('downloadFailed') || 'Failed to download image'
            });
        } finally {
            setIsDownloading(false);
        }
    };

    const renderImageItem = ({ item }) => (
        <TouchableOpacity
            style={styles.imageItem}
            onPress={() => setSelectedImage(item)}
            activeOpacity={0.8}
        >
            <Image
                source={{ uri: item.imageUrl }}
                style={styles.thumbnail}
                resizeMode="cover"
            />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.imageOverlay}
            >
                <Text style={styles.imageDate} numberOfLines={1}>
                    {item.month}
                </Text>
            </LinearGradient>
        </TouchableOpacity>
    );

    if (!isPremiumUser) {
        return (
            <View style={styles.container}>
                <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
                    <SafeAreaView style={styles.safeArea}>
                        <View style={styles.header}>
                            <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
                                <ArrowLeft size={24} color={COLORS.text.primary} />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>{t('gallery') || 'GALLERY'}</Text>
                            <View style={styles.headerButton} />
                        </View>

                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyTitle}>{t('premiumFeature') || 'Premium Feature'}</Text>
                            <Text style={styles.emptyText}>
                                {t('galleryPremiumMessage') || 'Upgrade to Premium to access your dream visualization gallery'}
                            </Text>
                            <TouchableOpacity
                                style={styles.premiumButton}
                                onPress={() => router.push('/premium')}
                            >
                                <Text style={styles.premiumButtonText}>{t('upgradeToPremium') || 'Upgrade to Premium'}</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </LinearGradient>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
                <SafeAreaView style={styles.safeArea}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
                            <ArrowLeft size={24} color={COLORS.text.primary} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{t('gallery') || 'GALLERY'}</Text>
                        <View style={styles.headerButton} />
                    </View>

                    {dreamsWithImages.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyTitle}>{t('noImages') || 'No Images Yet'}</Text>
                            <Text style={styles.emptyText}>
                                {t('noImagesMessage') || 'Create dream visualizations to see them here'}
                            </Text>
                        </View>
                    ) : (
                        <>
                            <Text style={styles.countText}>
                                {dreamsWithImages.length} {dreamsWithImages.length === 1 ? t('visualization') || 'visualization' : t('visualizations') || 'visualizations'}
                            </Text>
                            <FlatList
                                data={dreamsWithImages}
                                renderItem={renderImageItem}
                                keyExtractor={(item) => item.id}
                                numColumns={2}
                                contentContainerStyle={styles.gridContainer}
                                showsVerticalScrollIndicator={false}
                            />
                        </>
                    )}

                    {/* Full Screen Image Modal */}
                    <Modal
                        visible={selectedImage !== null}
                        transparent
                        animationType="fade"
                        onRequestClose={() => setSelectedImage(null)}
                    >
                        <View style={styles.modalOverlay}>
                            <SafeAreaView style={{ flex: 1 }}>
                                <View style={styles.modalHeader}>
                                    <TouchableOpacity
                                        style={styles.modalButton}
                                        onPress={() => setSelectedImage(null)}
                                    >
                                        <X size={24} color={COLORS.text.primary} />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.modalButton}
                                        onPress={() => handleDownload(selectedImage?.imageUrl)}
                                        disabled={isDownloading}
                                    >
                                        {isDownloading ? (
                                            <ActivityIndicator size="small" color={COLORS.text.primary} />
                                        ) : (
                                            <Download size={24} color={COLORS.text.primary} />
                                        )}
                                    </TouchableOpacity>
                                </View>

                                <View style={styles.modalContent}>
                                    {selectedImage && (
                                        <Image
                                            source={{ uri: selectedImage.imageUrl }}
                                            style={styles.fullImage}
                                            resizeMode="contain"
                                        />
                                    )}
                                </View>
                            </SafeAreaView>
                        </View>
                    </Modal>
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
        paddingHorizontal: SPACING.xl,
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
    countText: {
        fontSize: TYPOGRAPHY.sizes.body,
        color: COLORS.text.secondary,
        paddingHorizontal: SPACING.xl,
        marginBottom: SPACING.md,
    },
    gridContainer: {
        paddingHorizontal: SPACING.xl,
        paddingBottom: SPACING.xl,
    },
    imageItem: {
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        marginRight: SPACING.md,
        marginBottom: SPACING.md,
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        backgroundColor: COLORS.background.card,
        ...SHADOWS.card,
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SPACING.sm,
    },
    imageDate: {
        fontSize: TYPOGRAPHY.sizes.tiny,
        color: COLORS.text.primary,
        fontWeight: TYPOGRAPHY.weights.semibold,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.xxxl,
    },
    emptyTitle: {
        fontSize: TYPOGRAPHY.sizes.h2,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.primary,
        marginBottom: SPACING.md,
        textAlign: 'center',
    },
    emptyText: {
        fontSize: TYPOGRAPHY.sizes.body,
        color: COLORS.text.secondary,
        textAlign: 'center',
        lineHeight: TYPOGRAPHY.sizes.body * TYPOGRAPHY.lineHeights.relaxed,
    },
    premiumButton: {
        backgroundColor: COLORS.accent.gold,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.pill,
        marginTop: SPACING.xl,
        ...SHADOWS.button,
    },
    premiumButtonText: {
        fontSize: TYPOGRAPHY.sizes.md,
        fontWeight: TYPOGRAPHY.weights.bold,
        color: COLORS.text.button,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.98)',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.xl,
        paddingTop: SPACING.lg,
    },
    modalButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullImage: {
        width: '100%',
        aspectRatio: 1024 / 1792, // Portrait format to match DALL-E output
        maxHeight: Dimensions.get('window').height - 100,
    },
});
