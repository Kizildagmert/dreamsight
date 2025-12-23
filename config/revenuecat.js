/**
 * RevenueCat Configuration Module
 * 
 * This module manages RevenueCat API keys and product identifiers.
 * 
 * IMPORTANT FOR DEVELOPERS:
 * - Get your API keys from: https://app.revenuecat.com/
 * - Create separate API keys for iOS and Android
 * - Update product identifiers to match your App Store/Play Store products
 * - Update entitlement ID to match your RevenueCat dashboard
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a RevenueCat account at https://app.revenuecat.com/
 * 2. Create a new project for DreamSight
 * 3. Get your iOS and Android API keys from the project settings
 * 4. Add the keys to your .env file
 * 5. Create products in App Store Connect and Google Play Console
 * 6. Add the product IDs to RevenueCat dashboard
 * 7. Create an entitlement called "DreamSight Pro" in RevenueCat
 * 
 * @module config/revenuecat
 */

import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Retrieves an environment variable value
 * @param {string} key - The environment variable key
 * @param {string} [defaultValue] - Optional default value if key is not found
 * @returns {string} The environment variable value
 * @throws {Error} If the key is not found and no default value is provided
 */
const getEnvVar = (key, defaultValue) => {
  const value = Constants.expoConfig?.extra?.[key] || process.env[key];

  if (!value && defaultValue === undefined) {
    throw new Error(
      `❌ Missing required environment variable: ${key}\n\n` +
      `Please follow these steps:\n` +
      `1. Copy .env.example to .env\n` +
      `2. Add your ${key} to the .env file\n` +
      `3. Restart the development server\n\n` +
      `See SETUP_GUIDE.md for detailed RevenueCat setup instructions.`
    );
  }

  return value || defaultValue;
};

/**
 * RevenueCat Configuration Object
 * 
 * @typedef {Object} RevenueCatConfig
 * @property {string} apiKey - Platform-specific API key (iOS or Android)
 * @property {Object} products - Product identifiers for subscriptions
 * @property {string} products.monthly - Monthly subscription product ID
 * @property {string} products.yearly - Yearly subscription product ID
 * @property {string} products.lifetime - Lifetime purchase product ID
 * @property {string} defaultOffering - Default offering identifier
 * @property {string} entitlementId - Entitlement identifier for premium access
 */
export const REVENUECAT_CONFIG = {
  /**
   * Platform-specific API Key
   * Automatically selects iOS or Android key based on the platform
   */
  apiKey: Platform.select({
    ios: getEnvVar('EXPO_PUBLIC_REVENUECAT_IOS_API_KEY'),
    android: getEnvVar('EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY'),
    default: getEnvVar('EXPO_PUBLIC_REVENUECAT_IOS_API_KEY'), // Fallback for web/other
  }),

  /**
   * Product Identifiers
   * IMPORTANT: These must match your App Store Connect / Google Play Console product IDs
   * 
   * To customize:
   * 1. Create products in App Store Connect / Google Play Console
   * 2. Add the product IDs to RevenueCat dashboard
   * 3. Update these identifiers to match
   */
  products: {
    monthly: 'dreamsight_monthly',
    yearly: 'dreamsight_yearly',
    lifetime: 'dreamsight_lifetime',
  },

  /**
   * Offering Identifier
   * This should match the offering ID in your RevenueCat dashboard
   * Default offering is typically named 'default'
   */
  defaultOffering: 'default',

  /**
   * Entitlement Identifier
   * This is the name of the entitlement that grants premium access
   * IMPORTANT: This must match exactly with your RevenueCat dashboard
   * 
   * To customize:
   * 1. Go to RevenueCat dashboard > Entitlements
   * 2. Create or find your premium entitlement
   * 3. Update this value to match the entitlement identifier
   */
  entitlementId: getEnvVar('EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID', 'DreamSight Pro'),
};

/**
 * Validates RevenueCat configuration
 * Call this during app initialization to ensure all required values are set
 * 
 * @throws {Error} If any required configuration is missing
 * @example
 * import { validateRevenueCatConfig } from './config/revenuecat';
 * 
 * // In your App.js or _layout.js
 * validateRevenueCatConfig();
 */
export const validateRevenueCatConfig = () => {
  try {
    if (!REVENUECAT_CONFIG.apiKey) {
      throw new Error('RevenueCat API key is required');
    }

    if (!REVENUECAT_CONFIG.entitlementId) {
      throw new Error('RevenueCat entitlement ID is required');
    }

    console.log('✅ RevenueCat configuration validated successfully');
    console.log(`📱 Platform: ${Platform.OS}`);
    console.log(`🔑 Entitlement ID: ${REVENUECAT_CONFIG.entitlementId}`);
  } catch (error) {
    console.error('❌ RevenueCat configuration error:', error.message);
    throw error;
  }
};

export default REVENUECAT_CONFIG;
