# 🚀 DreamSight - Quick Start Guide

> **Step-by-step setup guide for beginners**

## 📋 What You Need

Before starting, make sure you have these installed:

1. **Node.js** (v18 or higher)
   - Download: https://nodejs.org/
   - Check installation: Run `node --version` in Terminal

2. **Expo Go** app (on your phone)
   - iOS: Download from App Store
   - Android: Download from Play Store

## ⚡ 5-Minute Setup

### Step 1: Open Project Folder
```bash
# Navigate to project directory
cd DreamSight
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱️ This may take 2-3 minutes. Please wait...

### Step 3: Add Your API Keys

1. Copy `.env.example` file and rename it to `.env`
2. Open `.env` file with a text editor
3. Fill in the following keys:

```env
# OpenAI API Key (REQUIRED)
EXPO_PUBLIC_OPENAI_API_KEY=paste-your-openai-key-here

# RevenueCat API Keys (for premium features)
EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=paste-your-ios-key-here
EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=paste-your-android-key-here
```

#### 🔑 How to Get OpenAI API Key?

1. Go to https://platform.openai.com/
2. Create an account (free)
3. Click **API keys** in the top right
4. Click **Create new secret key** button
5. Copy the key and paste it in `.env` file
6. **IMPORTANT**: You need to add a credit card (but won't be charged immediately)

**Cost**: Each dream interpretation ~$0.01-0.03 (very cheap!)

#### 💳 RevenueCat Keys (Optional)

If you don't want to test premium features, you can leave these empty.

To add them:
1. Go to https://app.revenuecat.com/
2. Create a free account
3. Create a new project
4. Copy the API keys

### Step 4: Start the App

```bash
npm start
```

You'll see a QR code on screen! 📱

### Step 5: Open on Your Phone

1. **iOS**: Scan QR code with Camera app
2. **Android**: Open Expo Go app and scan QR code

🎉 **Congratulations!** The app is now running on your phone!

## 🎨 Customization (Optional)

### Change App Name

Open `app.json`:
```json
{
  "expo": {
    "name": "MyApp",      // ← Change to your app name
    "slug": "myapp"       // ← Lowercase, no spaces
  }
}
```

### Change Colors

Open `constants/theme.js`:
```javascript
export const COLORS = {
  accent: {
    gold: '#YOUR_COLOR_HERE',  // ← Put your color code here
  }
};
```

### Add New Language

Open `utils/i18n.js` and add new translations.

## 🐛 Troubleshooting

### "Missing API Key" Error
- Make sure `.env` file is in the project root folder
- Make sure API key is copied correctly
- Restart the app: `npm start`

### QR Code Not Working
- Phone and computer must be on the same WiFi network
- Make sure Expo Go app is up to date

### "npm install" Error
- Make sure Node.js is installed: `node --version`
- Make sure you're in the project folder
- Delete `node_modules` folder and try again:
  ```bash
  rm -rf node_modules
  npm install
  ```

### App Running Slow
- This is normal in development mode
- Test on real device (not simulator)

## 📱 Test on Real Device

### iOS (Mac only)
```bash
npx expo run:ios
```

### Android
```bash
npx expo run:android
```

## 🚀 Publishing to Stores

To publish your app to App Store or Play Store:

1. Use **EAS Build** (Expo's build service)
2. See detailed guide in `SETUP_GUIDE.md`

## 📚 More Information

- **Detailed Setup**: `SETUP_GUIDE.md`
- **Technical Architecture**: `ARCHITECTURE.md`
- **Customization**: `CONTRIBUTING.md`
- **Main Documentation**: `README.md`

## 💡 Tips

1. **During development**: Run with `npm start`
2. **When you make changes**: App auto-refreshes
3. **Debugging**: Read error messages in Terminal
4. **Testing**: Test with Expo Go first, then build for production

## 🎯 Quick Checklist

- [ ] Node.js installed
- [ ] `npm install` completed
- [ ] `.env` file created
- [ ] OpenAI API key added
- [ ] `npm start` running
- [ ] QR code scanned
- [ ] App opened on phone

## ❓ Need Help?

If you're having issues:
1. Check the "Troubleshooting" section above
2. Read the troubleshooting section in `SETUP_GUIDE.md`
3. Check error messages in Terminal

---

**Good luck! 🎉**

*Note: This app is built with React Native and Expo. It works on both iOS and Android.*
