# DreamSight - AI-Powered Dream Interpretation App

<div align="center">

![DreamSight Logo](assets/icon.png)

**Transform your dreams into profound insights with AI-powered interpretation**

[![React Native](https://img.shields.io/badge/React%20Native-0.81-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0-black.svg)](https://expo.dev/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green.svg)](https://openai.com/)
[![License](https://img.shields.io/badge/License-Commercial-red.svg)](LICENSE)

</div>

## 📖 Overview

DreamSight is a premium React Native mobile application that uses OpenAI's GPT-4 to provide personalized dream interpretations. With multiple interpretation personas, beautiful UI, and premium subscription features, DreamSight offers users a unique journey into understanding their subconscious.

### ✨ Key Features

- **🌙 AI-Powered Interpretations**: Multiple interpretation personas (Mystic, Psychological, Islamic, Cosmic)
- **💬 Dream Chat**: Ask follow-up questions about your dreams
- **🎨 Dream Visualization**: Generate artistic representations with DALL-E
- **📔 Dream Journal**: Save and organize your dreams with favorites
- **📊 Insights & Statistics**: Track patterns, symbols, and streaks
- **🌍 Multi-Language**: Full support for English and Turkish
- **💎 Premium Features**: Unlimited interpretations, chat, and visualizations
- **🔒 Privacy First**: All data stored locally on device

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo CLI** - Install globally: `npm install -g expo-cli`
- **iOS Simulator** (Mac only) or **Android Emulator**
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
- **RevenueCat Account** - [Sign up here](https://app.revenuecat.com/)

### Installation

1. **Clone or extract the project**
   ```bash
   cd DreamSight
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```

4. **Add your API keys to `.env`**
   
   Open `.env` and add your actual API keys:
   ```env
   EXPO_PUBLIC_OPENAI_API_KEY=sk-proj-your-actual-openai-key-here
   EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=your-ios-revenuecat-key-here
   EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=your-android-revenuecat-key-here
   ```

   > ⚠️ **IMPORTANT**: Never commit the `.env` file to version control!

5. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

6. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

## 🔑 API Configuration

### OpenAI Setup

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env` file as `EXPO_PUBLIC_OPENAI_API_KEY`
4. **Important**: Add billing information to your OpenAI account

**Cost Estimate**: ~$0.01-0.05 per dream interpretation (using gpt-4o-mini)

### RevenueCat Setup

For detailed RevenueCat setup, see [SETUP_GUIDE.md](SETUP_GUIDE.md). Quick overview:

1. Create a RevenueCat account at [app.revenuecat.com](https://app.revenuecat.com/)
2. Create a new project
3. Get your API keys (separate for iOS and Android)
4. Create products in App Store Connect / Google Play Console
5. Add products to RevenueCat dashboard
6. Create an entitlement called "DreamSight Pro"
7. Add API keys to your `.env` file

## 📁 Project Structure

```
DreamSight/
├── app/                      # Expo Router screens
│   ├── (tabs)/              # Tab navigation screens
│   │   ├── index.js         # Home screen (dream input)
│   │   ├── journal.js       # Dream journal
│   │   └── profile.js       # User profile & settings
│   ├── chat.js              # Dream chat screen
│   ├── result.js            # Interpretation result
│   ├── premium.js           # Premium subscription
│   └── _layout.js           # Root layout
├── components/              # Reusable components
│   ├── InterpreterModal.js  # Persona selection modal
│   └── Toast.js             # Toast notifications
├── contexts/                # React Context providers
│   ├── DreamContext.js      # Dream state management
│   └── ToastContext.js      # Toast notifications
├── services/                # External service integrations
│   ├── openai.js            # OpenAI API integration
│   └── revenuecat.js        # RevenueCat SDK wrapper
├── config/                  # Configuration files
│   ├── api.js               # API keys and config
│   └── revenuecat.js        # RevenueCat config
├── constants/               # App constants
│   └── theme.js             # Design system (colors, typography)
├── utils/                   # Utility functions
│   ├── i18n.js              # Internationalization
│   ├── avatarPresets.js     # Avatar options
│   └── onboarding.js        # Onboarding data
├── assets/                  # Images, fonts, videos
├── .env.example             # Environment variables template
├── app.config.js            # Expo configuration
└── package.json             # Dependencies

```

## 🎨 Customization Guide

### Adding a New Language

1. Open `utils/i18n.js`
2. Add your language code to `SUPPORTED_LANGUAGES`
3. Add translations to the `translations` object
4. Test with `setLanguage('your-language-code')`

### Adding a New Interpretation Persona

1. Open `services/openai.js`
2. Add a new persona to `PERSONA_PROMPTS` object
3. Open `app/(tabs)/index.js` and `components/InterpreterModal.js`
4. Add the persona to the `personas` array with icon, label, and description
5. Add translations for the persona in `utils/i18n.js`

### Customizing the Theme

All design tokens are centralized in `constants/theme.js`:

```javascript
// Example: Change primary color
export const COLORS = {
  accent: {
    gold: '#YOUR_COLOR_HERE', // Change this
  },
  // ... other colors
};
```

### Changing Subscription Products

1. Update product IDs in `config/revenuecat.js`
2. Ensure products match your App Store / Play Store listings
3. Update RevenueCat dashboard with the same product IDs

## 🧪 Testing

### Testing Premium Features

For development, you can use RevenueCat's test mode:

1. Use the test API key provided in the RevenueCat dashboard
2. Test purchases will not charge real money
3. Use RevenueCat's test cards for purchase simulation

### Testing Dream Interpretation

The app includes input validation to prevent invalid inputs:
- Minimum 20 characters
- Maximum 1500 characters
- Must be a genuine dream narrative (not random text, code, etc.)

## 📱 Building for Production

### iOS

1. Configure your bundle identifier in `app.config.js`
2. Set up your App Store Connect account
3. Create app listing and configure in-app purchases
4. Build with EAS:
   ```bash
   eas build --platform ios
   ```

### Android

1. Configure your package name in `app.config.js`
2. Set up your Google Play Console account
3. Create app listing and configure in-app products
4. Build with EAS:
   ```bash
   eas build --platform android
   ```

## 🔒 Security & Privacy

- **API Keys**: Never commit `.env` file. Use environment variables.
- **Data Storage**: All dream data is stored locally using AsyncStorage
- **Network**: Only communicates with OpenAI and RevenueCat APIs
- **Privacy**: No analytics or tracking by default

## 🐛 Troubleshooting

### "Missing API Key" Error

- Ensure `.env` file exists and contains your API keys
- Restart the development server after adding keys
- Check that keys are prefixed with `EXPO_PUBLIC_`

### RevenueCat Initialization Error

- Verify API keys are correct for your platform (iOS/Android)
- Check that you're using the correct environment (sandbox vs production)
- Ensure products are configured in RevenueCat dashboard

### OpenAI API Errors

- Verify your API key is valid
- Check that you have billing set up on OpenAI account
- Ensure you haven't exceeded rate limits

### Build Errors

- Clear cache: `expo start -c`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Expo SDK compatibility

## 📚 Additional Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [ARCHITECTURE.md](ARCHITECTURE.md) - Technical architecture overview
- [CONTRIBUTING.md](CONTRIBUTING.md) - Guidelines for customization

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the additional documentation
3. Check OpenAI and RevenueCat documentation

## 📄 License

This is a commercial product. See [LICENSE](LICENSE) for details.

**Important**: This app uses third-party services (OpenAI, RevenueCat) that have their own terms of service and pricing. You are responsible for complying with their terms and managing your own API costs.

## 🙏 Acknowledgments

- **OpenAI** for GPT-4 and DALL-E APIs
- **RevenueCat** for subscription management
- **Expo** for the amazing development framework
- **React Native** community for excellent libraries

---

<div align="center">

**Made with ❤️ for dreamers worldwide**

[Report Bug](mailto:support@example.com) · [Request Feature](mailto:support@example.com)

</div>
