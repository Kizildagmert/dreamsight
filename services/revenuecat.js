/**
 * RevenueCat Service Module
 * 
 * This module provides a wrapper around the RevenueCat SDK for managing
 * in-app purchases and subscriptions.
 * 
 * FEATURES:
 * - Initialize RevenueCat SDK
 * - Fetch available subscription packages
 * - Purchase subscriptions
 * - Restore previous purchases
 * - Check premium status
 * - Listen for purchase updates
 * 
 * SETUP REQUIREMENTS:
 * 1. Configure RevenueCat API keys in .env file
 * 2. Create products in App Store Connect / Google Play Console
 * 3. Add products to RevenueCat dashboard
 * 4. Create entitlements in RevenueCat dashboard
 * 
 * @module services/revenuecat
 * @see {@link https://docs.revenuecat.com/docs/getting-started|RevenueCat Documentation}
 */

import Purchases from 'react-native-purchases';
import { REVENUECAT_CONFIG } from '../config/revenuecat';
import { isDebugEnabled } from '../config/api';

/**
 * Initialize RevenueCat SDK
 * 
 * This function must be called once when the app starts, typically in your
 * root component or App.js file. It configures the SDK with your API key
 * and sets up debug logging based on environment configuration.
 * 
 * @async
 * @throws {Error} If initialization fails (e.g., invalid API key)
 * 
 * @example
 * import { initializeRevenueCat } from './services/revenuecat';
 * 
 * // In your App.js or _layout.js
 * useEffect(() => {
 *   initializeRevenueCat();
 * }, []);
 */
export const initializeRevenueCat = async () => {
    try {
        console.log('🔑 Initializing RevenueCat...');

        // Configure SDK with API key
        Purchases.configure({
            apiKey: REVENUECAT_CONFIG.apiKey,
        });

        // Set debug logs based on environment
        // In production, this should be disabled for performance
        if (isDebugEnabled()) {
            Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
        } else {
            Purchases.setLogLevel(Purchases.LOG_LEVEL.INFO);
        }

        console.log('✅ RevenueCat initialized successfully');
    } catch (error) {
        console.error('❌ RevenueCat initialization error:', error);
        throw error;
    }
};

/**
 * Get available subscription offerings and packages
 * 
 * Fetches the current offerings configured in your RevenueCat dashboard.
 * An offering is a collection of subscription packages (monthly, yearly, etc.)
 * that you want to present to users.
 * 
 * @async
 * @returns {Promise<Object|null>} The current offering with available packages, or null if no offerings found
 * @throws {Error} If fetching offerings fails (e.g., network error)
 * 
 * @example
 * import { getOfferings } from './services/revenuecat';
 * 
 * const offering = await getOfferings();
 * if (offering) {
 *   const packages = offering.availablePackages;
 *   // Display packages to user
 * }
 */
export const getOfferings = async () => {
    try {
        console.log('📦 Fetching offerings...');

        const offerings = await Purchases.getOfferings();

        if (offerings.current !== null) {
            console.log('✅ Offerings fetched:', offerings.current.availablePackages.length, 'packages');
            return offerings.current;
        } else {
            console.warn('⚠️ No offerings found. Please configure offerings in RevenueCat dashboard.');
            return null;
        }
    } catch (error) {
        console.error('❌ Error fetching offerings:', error);
        throw error;
    }
};

/**
 * Purchase a subscription package
 * 
 * Initiates the purchase flow for a subscription package. This will show
 * the native payment sheet (App Store or Google Play) to the user.
 * 
 * @async
 * @param {Object} packageToPurchase - The package object from getOfferings()
 * @param {string} packageToPurchase.identifier - Package identifier (e.g., '$rc_monthly')
 * @param {Object} packageToPurchase.product - Product details including price
 * @returns {Promise<Object>} Customer info object with updated entitlements
 * @throws {Error} If purchase fails or user cancels
 * 
 * @example
 * import { getOfferings, purchasePackage } from './services/revenuecat';
 * 
 * const offering = await getOfferings();
 * const monthlyPackage = offering.availablePackages.find(
 *   pkg => pkg.identifier === '$rc_monthly'
 * );
 * 
 * try {
 *   const customerInfo = await purchasePackage(monthlyPackage);
 *   // Check customerInfo.entitlements to verify purchase
 * } catch (error) {
 *   // Handle error (user cancelled or purchase failed)
 * }
 */
export const purchasePackage = async (packageToPurchase) => {
    try {
        console.log('💳 Purchasing package:', packageToPurchase.identifier);

        const { customerInfo } = await Purchases.purchasePackage(packageToPurchase);

        console.log('✅ Purchase successful');
        return customerInfo;
    } catch (error) {
        if (error.userCancelled) {
            console.log('🚫 User cancelled purchase');
            throw new Error('Satın alma iptal edildi');
        } else {
            console.error('❌ Purchase error:', error);
            throw new Error('Satın alma sırasında bir hata oluştu');
        }
    }
};

/**
 * Restore previous purchases
 * 
 * Restores purchases made by the user on other devices or after reinstalling
 * the app. This is required by Apple's App Store guidelines and should be
 * accessible from your app's settings or purchase screen.
 * 
 * @async
 * @returns {Promise<Object>} Customer info object with restored entitlements
 * @throws {Error} If restore fails (e.g., network error)
 * 
 * @example
 * import { restorePurchases } from './services/revenuecat';
 * 
 * try {
 *   const customerInfo = await restorePurchases();
 *   // Check customerInfo.entitlements to see restored purchases
 *   if (customerInfo.entitlements.active['DreamSight Pro']) {
 *     // User has premium access
 *   }
 * } catch (error) {
 *   // Handle error
 * }
 */
export const restorePurchases = async () => {
    try {
        console.log('🔄 Restoring purchases...');

        const customerInfo = await Purchases.restorePurchases();

        console.log('✅ Purchases restored');
        return customerInfo;
    } catch (error) {
        console.error('❌ Restore error:', error);
        throw new Error('Satın almalar geri yüklenirken bir hata oluştu');
    }
};

/**
 * Check if user has premium access
 * 
 * Checks the user's current entitlements to determine if they have active
 * premium access. This should be called when the app starts and whenever
 * you need to verify premium status.
 * 
 * @async
 * @returns {Promise<{isPremium: boolean, expiryDate: string|null}>} Premium status and expiry date
 * @property {boolean} isPremium - True if user has active premium entitlement
 * @property {string|null} expiryDate - ISO 8601 date string of when premium expires, or null if not premium
 * 
 * @example
 * import { checkPremiumStatus } from './services/revenuecat';
 * 
 * const { isPremium, expiryDate } = await checkPremiumStatus();
 * if (isPremium) {
 *   console.log('User is premium until:', expiryDate);
 *   // Enable premium features
 * } else {
 *   // Show paywall or limit features
 * }
 */
export const checkPremiumStatus = async () => {
    try {
        const customerInfo = await Purchases.getCustomerInfo();
        const isPremium = typeof customerInfo.entitlements.active[REVENUECAT_CONFIG.entitlementId] !== 'undefined';

        // Get expiry date if premium
        let expiryDate = null;
        if (isPremium) {
            const entitlement = customerInfo.entitlements.active[REVENUECAT_CONFIG.entitlementId];
            expiryDate = entitlement.expirationDate; // ISO 8601 format
        }

        console.log('🔍 Premium status:', isPremium, 'Expiry:', expiryDate);
        return { isPremium, expiryDate };
    } catch (error) {
        console.error('❌ Error checking premium status:', error);
        return { isPremium: false, expiryDate: null };
    }
};

/**
 * Get customer information
 * 
 * Retrieves the current customer's information including all entitlements,
 * subscriptions, and purchase history.
 * 
 * @async
 * @returns {Promise<Object>} Customer information object
 * @throws {Error} If fetching customer info fails
 * 
 * @example
 * import { getCustomerInfo } from './services/revenuecat';
 * 
 * const customerInfo = await getCustomerInfo();
 * console.log('Active entitlements:', customerInfo.entitlements.active);
 * console.log('All purchases:', customerInfo.allPurchasedProductIdentifiers);
 */
export const getCustomerInfo = async () => {
    try {
        const customerInfo = await Purchases.getCustomerInfo();
        return customerInfo;
    } catch (error) {
        console.error('❌ Error getting customer info:', error);
        throw error;
    }
};

/**
 * Set up listener for customer info updates
 * 
 * Registers a callback that will be called whenever the customer's info
 * changes (e.g., after a purchase or when a subscription renews/expires).
 * This is useful for updating UI in real-time.
 * 
 * @param {Function} callback - Callback function that receives updated customer info
 * @param {Object} callback.customerInfo - The updated customer information
 * 
 * @example
 * import { setupCustomerInfoListener } from './services/revenuecat';
 * 
 * setupCustomerInfoListener((customerInfo) => {
 *   const isPremium = customerInfo.entitlements.active['DreamSight Pro'];
 *   setIsPremiumUser(!!isPremium);
 * });
 */
export const setupCustomerInfoListener = (callback) => {
    Purchases.addCustomerInfoUpdateListener((customerInfo) => {
        console.log('📢 Customer info updated');
        callback(customerInfo);
    });
};

/**
 * Format package price for display
 * 
 * Extracts and returns the localized price string from a package object.
 * The price string is already formatted according to the user's locale
 * (e.g., "$9.99", "€9,99", "¥999").
 * 
 * @param {Object} packageObj - Package object from getOfferings()
 * @param {Object} packageObj.product - Product details
 * @param {string} packageObj.product.priceString - Localized price string
 * @returns {string} Formatted price string, or empty string if invalid package
 * 
 * @example
 * import { getOfferings, formatPrice } from './services/revenuecat';
 * 
 * const offering = await getOfferings();
 * const monthlyPackage = offering.availablePackages[0];
 * const price = formatPrice(monthlyPackage); // "$9.99"
 */
export const formatPrice = (packageObj) => {
    if (!packageObj || !packageObj.product) return '';

    const { priceString } = packageObj.product;
    return priceString;
};

/**
 * Get a specific package by identifier
 * 
 * Finds and returns a package from an offering by its identifier.
 * Package identifiers are typically like '$rc_monthly', '$rc_annual', etc.
 * 
 * @param {Object} offering - Offering object from getOfferings()
 * @param {Array} offering.availablePackages - Array of available packages
 * @param {string} identifier - Package identifier to search for
 * @returns {Object|null} Package object if found, null otherwise
 * 
 * @example
 * import { getOfferings, getPackageByIdentifier } from './services/revenuecat';
 * 
 * const offering = await getOfferings();
 * const monthlyPackage = getPackageByIdentifier(offering, '$rc_monthly');
 * if (monthlyPackage) {
 *   console.log('Monthly price:', monthlyPackage.product.priceString);
 * }
 */
export const getPackageByIdentifier = (offering, identifier) => {
    if (!offering || !offering.availablePackages) return null;

    return offering.availablePackages.find(
        pkg => pkg.identifier === identifier
    ) || null;
};

export default {
    initializeRevenueCat,
    getOfferings,
    purchasePackage,
    restorePurchases,
    checkPremiumStatus,
    getCustomerInfo,
    setupCustomerInfoListener,
    formatPrice,
    getPackageByIdentifier,
};
