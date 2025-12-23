import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { X, Check } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useDreams } from '../contexts/DreamContext';
import { getOfferings, purchasePackage, restorePurchases } from '../services/revenuecat';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../constants/theme';
import Toast from '../components/Toast';
import { t } from '../utils/i18n';
import { Video } from 'expo-av';

const { height, width } = Dimensions.get('window');

export default function PremiumScreen() {
  const router = useRouter();
  const { returnTo } = useLocalSearchParams();
  const { refreshPremiumStatus } = useDreams();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [toast, setToast] = useState({ visible: false, type: 'success', message: '' });
  const videoRef = useRef(null);

  useEffect(() => {
    loadOfferings();
  }, []);

  const showToast = (type, message) => {
    setToast({ visible: true, type, message });
  };

  const hideToast = () => {
    setToast({ ...toast, visible: false });
  };

  const loadOfferings = async () => {
    try {
      setIsLoading(true);
      const currentOffering = await getOfferings();

      if (currentOffering && currentOffering.availablePackages.length > 0) {
        const sortedPackages = currentOffering.availablePackages.sort((a, b) => {
          const order = { MONTHLY: 1, ANNUAL: 2, LIFETIME: 3 };
          return (order[a.packageType] || 99) - (order[b.packageType] || 99);
        });

        setPackages(sortedPackages);

        // Default select annual
        const defaultPkg = sortedPackages.find(pkg => pkg.packageType === 'ANNUAL')
          || sortedPackages[0];
        setSelectedPackage(defaultPkg);
      }
    } catch (error) {
      showToast('error', 'Could not load subscription packages');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (!selectedPackage) return;

    try {
      setIsPurchasing(true);
      await purchasePackage(selectedPackage);
      await refreshPremiumStatus(true);

      setTimeout(() => {
        // If returnTo is specified, navigate there, otherwise go back
        if (returnTo) {
          router.replace(returnTo);
        } else {
          router.back();
        }
      }, 1000);
    } catch (error) {
      setIsPurchasing(false);
      if (error.message !== 'Satın alma iptal edildi') {
        showToast('error', error.message || 'Purchase failed');
      }
    }
  };

  const handleRestore = async () => {
    try {
      await restorePurchases();
      await refreshPremiumStatus();
      showToast('success', 'Purchases restored successfully');
    } catch (error) {
      showToast('error', error.message || 'Could not restore purchases');
    }
  };

  const getPackageInfo = (pkg) => {
    const price = pkg.product.priceString;

    switch (pkg.packageType) {
      case 'MONTHLY':
        return {
          title: t('monthly'),
          price: price,
          period: `/${t('monthly').toLowerCase()}`,
        };
      case 'ANNUAL':
        return {
          title: t('annual'),
          price: price,
          period: `/${t('annual').toLowerCase()}`,
          badge: t('bestValue'),
          save: '%33',
        };
      default:
        return {
          title: pkg.packageType,
          price: price,
          period: '',
        };
    }
  };

  const features = [
    t('unlimitedInterpretations'),
    t('aiConversations'),
    t('visualizeDreams'),
    t('allStyles'),
  ];

  // Filter to show only Monthly and Annual
  const displayPackages = packages.filter(pkg =>
    pkg.packageType === 'MONTHLY' || pkg.packageType === 'ANNUAL'
  );

  if (isLoading) {
    return (
      <LinearGradient
        colors={['#0a0015', '#1a0a2e', '#2d1b4e']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#D4AF37" />
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#0a0015', '#1a0a2e', '#2d1b4e']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <Toast
          visible={toast.visible}
          type={toast.type}
          message={toast.message}
          onHide={hideToast}
        />

        <TouchableOpacity style={styles.closeButton} onPress={() => {
          // If returnTo is specified, navigate there, otherwise go back
          if (returnTo) {
            router.replace(returnTo);
          } else {
            router.back();
          }
        }}>
          <X size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Hero Video Background */}
        <View style={styles.videoWrapper}>
          <Video
            ref={videoRef}
            source={require('../assets/Dream_Animation_Generation.mp4')}
            style={styles.heroVideo}
            resizeMode="cover"
            shouldPlay
            isLooping
            isMuted
          />
          <LinearGradient
            colors={['transparent', 'rgba(10, 0, 21, 0.8)', '#0a0015']}
            style={styles.videoGradient}
          />
        </View>

        {/* Bottom Sheet Card */}
        <View style={styles.bottomSheetContainer}>
          <BlurView intensity={10} tint="dark" style={styles.blurView}>
            <LinearGradient
              colors={['rgba(10, 0, 21, 0.95)', 'rgba(26, 10, 46, 0.95)', 'rgba(45, 27, 78, 0.98)']}
              style={styles.bottomSheet}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.sheetContent}
                bounces={false}
              >
                {/* Headline */}
                <Text style={styles.headline}>{t('premiumHeadline')}</Text>

                {/* Features Card */}
                <View style={styles.featuresCard}>
                  {features.map((feature, index) => (
                    <View key={index} style={styles.featureRow}>
                      <View style={styles.checkIconContainer}>
                        <Check size={18} color="#D4AF37" strokeWidth={2.5} />
                      </View>
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>

                {/* Pricing Options */}
                <View style={styles.pricingContainer}>
                  {displayPackages.map((pkg) => {
                    const info = getPackageInfo(pkg);
                    const isSelected = selectedPackage?.identifier === pkg.identifier;
                    const isAnnual = pkg.packageType === 'ANNUAL';

                    return (
                      <TouchableOpacity
                        key={pkg.identifier}
                        style={[
                          styles.pricingCard,
                          isSelected && styles.pricingCardSelected,
                        ]}
                        onPress={() => setSelectedPackage(pkg)}
                        activeOpacity={0.7}
                      >
                        {info.badge && (
                          <View style={styles.bestValueBadge}>
                            <Text style={styles.bestValueText}>{info.badge}</Text>
                          </View>
                        )}
                        {info.save && (
                          <View style={styles.saveBadge}>
                            <Text style={styles.saveText}>{info.save}</Text>
                          </View>
                        )}
                        <Text style={styles.pricingTitle}>{info.title}</Text>
                        <Text style={styles.pricingPrice}>{info.price}</Text>
                        <Text style={styles.pricingPeriod}>{info.period}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* CTA Button */}
                <TouchableOpacity
                  style={styles.ctaButton}
                  onPress={handlePurchase}
                  disabled={isPurchasing}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#D4AF37', '#F4D03F', '#D4AF37']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.ctaGradient}
                  >
                    {isPurchasing ? (
                      <ActivityIndicator size="small" color="#000" />
                    ) : (
                      <Text style={styles.ctaText}>{t('tryFreeTrial')}</Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Social Proof */}
                <Text style={styles.socialProof}>{t('socialProof')}</Text>

                {/* Footer */}
                <Text style={styles.footerText}>{t('cancelAnytime')}</Text>
                <View style={styles.footerLinks}>
                  <TouchableOpacity onPress={() => router.replace('/terms')}>
                    <Text style={styles.footerLink}>{t('terms')}</Text>
                  </TouchableOpacity>
                  <Text style={styles.footerDot}>•</Text>
                  <TouchableOpacity onPress={() => router.replace('/privacy-policy')}>
                    <Text style={styles.footerLink}>{t('privacy')}</Text>
                  </TouchableOpacity>
                  <Text style={styles.footerDot}>•</Text>
                  <TouchableOpacity onPress={handleRestore}>
                    <Text style={styles.footerLink}>Restore</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </LinearGradient>
          </BlurView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Hero Video
  videoWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.45,
    overflow: 'hidden',
  },
  heroVideo: {
    width: '100%',
    height: '100%',
  },
  videoGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
  },

  // Bottom Sheet
  bottomSheetContainer: {
    position: 'absolute',
    top: height * 0.42,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blurView: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  bottomSheet: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    borderBottomWidth: 0,
  },
  sheetContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.lg,
  },

  // Headline
  headline: {
    fontSize: 22,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 28,
    textShadowColor: 'rgba(212, 175, 55, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },

  // Features Card
  featuresCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: RADIUS.lg,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  checkIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  featureText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: '#FFFFFF',
    flex: 1,
    fontWeight: TYPOGRAPHY.weights.medium,
  },

  // Pricing
  pricingContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  pricingCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: RADIUS.lg,
    padding: SPACING.sm,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    position: 'relative',
  },
  pricingCardSelected: {
    borderColor: '#D4AF37',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  pricingCardAnnual: {
    borderColor: '#D4AF37',
    borderWidth: 2,
  },
  bestValueBadge: {
    position: 'absolute',
    top: -10,
    backgroundColor: '#D4AF37',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
  },
  bestValueText: {
    fontSize: 10,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#000',
    textTransform: 'uppercase',
  },
  saveBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  saveText: {
    fontSize: 11,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#D4AF37',
  },
  pricingTitle: {
    fontSize: TYPOGRAPHY.sizes.body,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: '#FFFFFF',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  pricingPrice: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#D4AF37',
    marginBottom: 2,
  },
  pricingPeriod: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: 'rgba(255, 255, 255, 0.6)',
  },

  // CTA Button
  ctaButton: {
    width: '100%',
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  ctaGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#000',
  },

  // Social Proof
  socialProof: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: SPACING.sm,
    fontWeight: TYPOGRAPHY.weights.medium,
  },

  // Footer
  footerText: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    marginBottom: 4,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  footerLink: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  footerDot: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    color: 'rgba(255, 255, 255, 0.3)',
  },
});
