/**
 * API Configuration Module
 * 
 * This module manages API keys and configuration for external services.
 * 
 * IMPORTANT FOR DEVELOPERS:
 * - Never commit API keys to version control
 * - Copy .env.example to .env and add your actual API keys
 * - Get OpenAI API key from: https://platform.openai.com/api-keys
 * - Get RevenueCat API keys from: https://app.revenuecat.com/
 * 
 * @module config/api
 */

import Constants from 'expo-constants';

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
      `See README.md for detailed setup instructions.`
    );
  }

  return value || defaultValue;
};

/**
 * OpenAI API Key
 * Required for dream interpretation functionality
 * @type {string}
 */
export const OPENAI_API_KEY = getEnvVar('EXPO_PUBLIC_OPENAI_API_KEY');

/**
 * OpenAI API Configuration
 * Controls the behavior of the OpenAI API calls
 * 
 * @typedef {Object} APIConfig
 * @property {string} model - The OpenAI model to use (default: gpt-4o-mini)
 * @property {number} temperature - Controls randomness (0-1, lower = more focused)
 * @property {number} max_tokens - Maximum length of the response
 */
export const API_CONFIG = {
  model: getEnvVar('EXPO_PUBLIC_OPENAI_MODEL', 'gpt-4o-mini'),
  temperature: parseFloat(getEnvVar('EXPO_PUBLIC_OPENAI_TEMPERATURE', '0.3')),
  max_tokens: parseInt(getEnvVar('EXPO_PUBLIC_OPENAI_MAX_TOKENS', '1500'), 10),
};

/**
 * Validates that all required API keys are configured
 * Call this during app initialization to fail fast if configuration is missing
 * 
 * @throws {Error} If any required API key is missing
 * @example
 * import { validateAPIConfig } from './config/api';
 * 
 * // In your App.js or _layout.js
 * validateAPIConfig();
 */
export const validateAPIConfig = () => {
  try {
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is required');
    }

    console.log('✅ API configuration validated successfully');
    console.log(`📊 Using OpenAI model: ${API_CONFIG.model}`);
  } catch (error) {
    console.error('❌ API configuration error:', error.message);
    throw error;
  }
};

/**
 * Check if the app is running in development mode
 * @returns {boolean} True if in development mode
 */
export const isDevelopment = () => {
  return getEnvVar('EXPO_PUBLIC_ENV', 'development') === 'development';
};

/**
 * Check if debug logs should be enabled
 * @returns {boolean} True if debug logs are enabled
 */
export const isDebugEnabled = () => {
  return getEnvVar('EXPO_PUBLIC_DEBUG_LOGS', 'true') === 'true';
};
