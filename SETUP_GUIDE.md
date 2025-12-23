# DreamSight Setup Guide

This guide provides step-by-step instructions for setting up DreamSight for development or customization.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [OpenAI Configuration](#openai-configuration)
4. [RevenueCat Configuration](#revenuecat-configuration)
5. [Testing Premium Features](#testing-premium-features)
6. [Common Issues](#common-issues)

## Prerequisites

### Required Software

1. **Node.js (v18+)**
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **Package Manager**
   - npm (comes with Node.js) or yarn
   - Verify: `npm --version`

3. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

4. **Development Environment**
   - **For iOS**: Xcode (Mac only) - [Download from App Store](https://apps.apple.com/app/xcode/id497799835)
   - **For Android**: Android Studio - [Download](https://developer.android.com/studio)

### Required Accounts

1. **OpenAI Account**
   - Sign up at [platform.openai.com](https://platform.openai.com/)
   - Add payment method (required for API access)

2. **RevenueCat Account**
   - Sign up at [app.revenuecat.com](https://app.revenuecat.com/)
   - Free tier available for development

3. **Apple Developer Account** (for iOS)
   - Required for App Store distribution
   - $99/year - [Sign up](https://developer.apple.com/programs/)

4. **Google Play Developer Account** (for Android)
   - Required for Play Store distribution
   - $25 one-time fee - [Sign up](https://play.google.com/console/signup)

## Initial Setup

### 1. Install Dependencies

```bash
cd DreamSight
npm install
```

### 2. Create Environment File

```bash
cp .env.example .env
```

Your `.env` file should look like this:

```env
# OpenAI Configuration
EXPO_PUBLIC_OPENAI_API_KEY=your_key_here
EXPO_PUBLIC_OPENAI_MODEL=gpt-4o-mini
EXPO_PUBLIC_OPENAI_TEMPERATURE=0.3
EXPO_PUBLIC_OPENAI_MAX_TOKENS=1500

# RevenueCat Configuration
EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=your_ios_key_here
EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=your_android_key_here
EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID=DreamSight Pro

# App Configuration
EXPO_PUBLIC_ENV=development
EXPO_PUBLIC_DEBUG_LOGS=true
```

## OpenAI Configuration

### Step 1: Get Your API Key

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Give it a name (e.g., "DreamSight Development")
4. Copy the key immediately (you won't be able to see it again)
5. Paste it into your `.env` file as `EXPO_PUBLIC_OPENAI_API_KEY`

### Step 2: Set Up Billing

1. Go to [platform.openai.com/account/billing](https://platform.openai.com/account/billing)
2. Click "Add payment method"
3. Add a credit card
4. Set up usage limits (recommended: $10-20/month for development)

### Step 3: Understand Costs

**Model**: gpt-4o-mini (recommended for cost-effectiveness)

**Estimated Costs per Dream**:
- Dream interpretation: ~$0.01-0.03
- Chat message: ~$0.005-0.01
- Image generation (DALL-E): ~$0.04

**Monthly Estimate** (for development):
- 100 test interpretations: ~$2-3
- 50 chat messages: ~$0.50
- 20 images: ~$0.80
- **Total**: ~$3-5/month

### Step 4: Test Your Configuration

```bash
npm start
```

Try interpreting a dream. If you see an error about API keys, check:
- `.env` file exists in the root directory
- API key is correct and starts with `sk-`
- You've restarted the development server after adding the key

## RevenueCat Configuration

### Step 1: Create RevenueCat Project

1. Go to [app.revenuecat.com](https://app.revenuecat.com/)
2. Click "Create new project"
3. Name it "DreamSight"
4. Select your platform (iOS, Android, or both)

### Step 2: Get API Keys

1. In your RevenueCat project, go to **Settings** → **API Keys**
2. Copy the **Public API Key** for iOS
3. Copy the **Public API Key** for Android
4. Add them to your `.env` file:
   ```env
   EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=appl_xxxxx
   EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=goog_xxxxx
   ```

### Step 3: Create Products (iOS)

1. **In App Store Connect**:
   - Go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com/)
   - Create your app if you haven't already
   - Go to **Features** → **In-App Purchases**
   - Click **+** to create a new subscription
   - Product ID: `dreamsight_monthly` (or your choice)
   - Add pricing and descriptions

2. **In RevenueCat Dashboard**:
   - Go to **Products**
   - Click **+ New**
   - Select **iOS**
   - Enter the same Product ID: `dreamsight_monthly`
   - Click **Save**

### Step 4: Create Products (Android)

1. **In Google Play Console**:
   - Go to [play.google.com/console](https://play.google.com/console/)
   - Select your app
   - Go to **Monetize** → **Subscriptions**
   - Click **Create subscription**
   - Product ID: `dreamsight_monthly`
   - Add pricing and descriptions

2. **In RevenueCat Dashboard**:
   - Go to **Products**
   - Click **+ New**
   - Select **Android**
   - Enter the same Product ID: `dreamsight_monthly`
   - Click **Save**

### Step 5: Create Entitlement

1. In RevenueCat dashboard, go to **Entitlements**
2. Click **+ New Entitlement**
3. Name: `DreamSight Pro`
4. Identifier: `DreamSight Pro` (must match `.env` file)
5. Click **Save**
6. Attach your products to this entitlement

### Step 6: Create Offering

1. Go to **Offerings**
2. Click **+ New Offering**
3. Identifier: `default`
4. Add your products to the offering
5. Set one as the default package
6. Click **Save**

## Testing Premium Features

### Using RevenueCat Sandbox

RevenueCat automatically uses sandbox mode when you're in development:

1. **iOS Sandbox Testing**:
   - Create a sandbox tester account in App Store Connect
   - Sign out of your real Apple ID on your device
   - When you make a test purchase, sign in with the sandbox account
   - Purchases are free and won't charge real money

2. **Android Testing**:
   - Add your Google account as a license tester in Play Console
   - Purchases will show as test purchases
   - No real money will be charged

### Manual Premium Override (Development Only)

For quick testing without going through the purchase flow:

1. Open the app
2. Go to Profile → Settings
3. You can manually toggle premium status in development mode

> ⚠️ **Important**: Remove any manual override code before production release!

## Common Issues

### Issue: "Missing API Key" Error

**Solution**:
1. Check that `.env` file exists in the project root
2. Verify all keys are prefixed with `EXPO_PUBLIC_`
3. Restart the development server: `expo start -c`

### Issue: RevenueCat "Invalid API Key"

**Solution**:
1. Verify you're using the correct key for your platform (iOS vs Android)
2. Check that the key starts with `appl_` (iOS) or `goog_` (Android)
3. Ensure you're not using the secret key (should be public key)

### Issue: "No Offerings Found"

**Solution**:
1. Check that products are created in App Store Connect / Play Console
2. Verify products are added to RevenueCat dashboard
3. Ensure products are attached to an entitlement
4. Check that an offering exists with identifier "default"
5. Wait a few minutes for RevenueCat to sync

### Issue: OpenAI "Insufficient Quota"

**Solution**:
1. Go to OpenAI billing settings
2. Add a payment method
3. Set up usage limits
4. Wait a few minutes for the quota to update

### Issue: "Rate Limit Exceeded"

**Solution**:
1. You're making too many API requests too quickly
2. Wait a few minutes before trying again
3. Consider implementing rate limiting in your code
4. Upgrade your OpenAI plan if needed

### Issue: Build Fails

**Solution**:
1. Clear cache: `expo start -c`
2. Delete node_modules: `rm -rf node_modules && npm install`
3. Clear Metro bundler cache: `npx react-native start --reset-cache`
4. Check for Expo SDK compatibility issues

## Next Steps

Once you have everything set up:

1. **Test the app thoroughly**:
   - Try dream interpretation with different personas
   - Test the chat feature
   - Generate dream images
   - Test premium purchase flow

2. **Customize the app**:
   - See [README.md](README.md) for customization options
   - See [ARCHITECTURE.md](ARCHITECTURE.md) for technical details

3. **Prepare for production**:
   - Set `EXPO_PUBLIC_ENV=production` in `.env`
   - Set `EXPO_PUBLIC_DEBUG_LOGS=false`
   - Switch RevenueCat to production mode
   - Test on real devices
   - Submit to App Store / Play Store

## Getting Help

If you encounter issues not covered here:

1. Check the [README.md](README.md) troubleshooting section
2. Review [RevenueCat documentation](https://docs.revenuecat.com/)
3. Review [OpenAI API documentation](https://platform.openai.com/docs)
4. Check [Expo documentation](https://docs.expo.dev/)

---

**Happy coding! 🚀**
