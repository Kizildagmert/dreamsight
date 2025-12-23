export default {
    name: 'dreamsight',
    slug: 'dreamsight',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'dark',
    splash: {
        image: './assets/splash.png',
        resizeMode: 'contain',
        backgroundColor: '#0A0E27'
    },
    assetBundlePatterns: [
        '**/*'
    ],
    ios: {
        supportsTablet: true,
        bundleIdentifier: 'com.dreamsight.app'
    },
    android: {
        adaptiveIcon: {
            foregroundImage: './assets/adaptive-icon.png',
            backgroundColor: '#0A0E27'
        },
        package: 'com.dreamsight.app'
    },
    web: {
        favicon: './assets/favicon.png'
    },
    extra: {
        // Environment variables are automatically loaded from .env file
        // Access them using Constants.expoConfig.extra.VARIABLE_NAME
        EXPO_PUBLIC_OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
        EXPO_PUBLIC_OPENAI_MODEL: process.env.EXPO_PUBLIC_OPENAI_MODEL,
        EXPO_PUBLIC_OPENAI_TEMPERATURE: process.env.EXPO_PUBLIC_OPENAI_TEMPERATURE,
        EXPO_PUBLIC_OPENAI_MAX_TOKENS: process.env.EXPO_PUBLIC_OPENAI_MAX_TOKENS,
        EXPO_PUBLIC_REVENUECAT_IOS_API_KEY: process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY,
        EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY,
        EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID: process.env.EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID,
        EXPO_PUBLIC_ENV: process.env.EXPO_PUBLIC_ENV,
        EXPO_PUBLIC_DEBUG_LOGS: process.env.EXPO_PUBLIC_DEBUG_LOGS,
    }
};
