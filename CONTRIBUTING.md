# Contributing to DreamSight

Thank you for your interest in customizing DreamSight! This guide will help you make changes and add new features to the app.

## Table of Contents

1. [Code Style Guidelines](#code-style-guidelines)
2. [Adding New Features](#adding-new-features)
3. [Adding New Personas](#adding-new-personas)
4. [Adding New Languages](#adding-new-languages)
5. [Customizing the UI](#customizing-the-ui)
6. [Best Practices](#best-practices)

## Code Style Guidelines

### JavaScript/React Native

- **Use functional components** with hooks (no class components)
- **Use const/let** instead of var
- **Use arrow functions** for consistency
- **Add JSDoc comments** for all exported functions
- **Use meaningful variable names** (e.g., `dreamText` not `dt`)

### File Organization

- **One component per file**
- **Group related files** in the same directory
- **Use index.js** for barrel exports when appropriate

### Naming Conventions

- **Components**: PascalCase (e.g., `DreamCard.js`)
- **Functions**: camelCase (e.g., `interpretDream`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_CONFIG`)
- **Files**: camelCase for utilities, PascalCase for components

## Adding New Features

### Example: Adding a "Dream Reminder" Feature

1. **Plan the feature**:
   - What does it do? (Send daily notifications to record dreams)
   - Where does it fit? (Profile screen settings)
   - What data is needed? (Reminder time, enabled/disabled)

2. **Update state management** (`contexts/DreamContext.js`):
   ```javascript
   const [reminderSettings, setReminderSettings] = useState({
     enabled: false,
     time: '08:00',
   });

   const updateReminderSettings = async (settings) => {
     try {
       const newSettings = { ...reminderSettings, ...settings };
       await AsyncStorage.setItem('reminderSettings', JSON.stringify(newSettings));
       setReminderSettings(newSettings);
     } catch (error) {
       throw new Error('Failed to update reminder settings');
     }
   };
   ```

3. **Create the UI component**:
   ```javascript
   // components/ReminderSettings.js
   import React from 'react';
   import { View, Text, Switch } from 'react-native';

   export default function ReminderSettings({ settings, onUpdate }) {
     return (
       <View>
         <Text>Daily Reminder</Text>
         <Switch
           value={settings.enabled}
           onValueChange={(enabled) => onUpdate({ enabled })}
         />
       </View>
     );
   }
   ```

4. **Integrate into profile screen**:
   ```javascript
   // app/(tabs)/profile.js
   import ReminderSettings from '../../components/ReminderSettings';

   <ReminderSettings
     settings={reminderSettings}
     onUpdate={updateReminderSettings}
   />
   ```

5. **Add translations** (`utils/i18n.js`):
   ```javascript
   dailyReminder: {
     en: 'Daily Reminder',
     tr: 'Günlük Hatırlatma',
   },
   ```

## Adding New Personas

### Step-by-Step Guide

1. **Add persona prompt** (`services/openai.js`):
   ```javascript
   const PERSONA_PROMPTS = {
     // ... existing personas
     tarot: `You are a tarot reader interpreting dreams through tarot symbolism.
     
     CRITICAL VALIDATION RULES - CHECK FIRST:
     [Same validation rules as other personas]
     
     Return JSON:
     {
       "title": "Dream title",
       "interpretation": "2-3 paragraphs using tarot symbolism",
       "symbols": [{"name": "SYMBOL", "meaning": "Tarot meaning"}],
       "mood": "Dream mood",
       "category": "LUCID, KABUS, HABERCİ, BİLİNÇALTI, or DÖNÜŞÜM",
       "insightScore": 85
     }`,
   };
   ```

2. **Add persona to UI** (`app/(tabs)/index.js` and `components/InterpreterModal.js`):
   ```javascript
   const personas = [
     // ... existing personas
     {
       id: 'tarot',
       icon: Sparkles, // Choose appropriate icon
       label: t('tarotReading'),
       description: t('tarotReadingDesc'),
       color: '#D97FB8',
     },
   ];
   ```

3. **Add translations** (`utils/i18n.js`):
   ```javascript
   tarotReading: {
     en: 'Tarot Reading',
     tr: 'Tarot Yorumu',
   },
   tarotReadingDesc: {
     en: 'Interpret through tarot symbolism',
     tr: 'Tarot sembolleriyle yorumla',
   },
   ```

4. **Test the persona**:
   - Enter a dream
   - Select the new persona
   - Verify the interpretation style matches expectations

## Adding New Languages

### Step-by-Step Guide

1. **Add language code** (`utils/i18n.js`):
   ```javascript
   const SUPPORTED_LANGUAGES = ['en', 'tr', 'es']; // Added Spanish
   ```

2. **Add translations**:
   ```javascript
   const translations = {
     homeTitle: {
       en: 'Unlock Your Dreams',
       tr: 'Rüyalarınızı Keşfedin',
       es: 'Descubre Tus Sueños', // New translation
     },
     // ... add all translations
   };
   ```

3. **Update persona prompts** (`services/openai.js`):
   ```javascript
   // Add Spanish language detection
   const isSpanish = /[áéíóúñ]/.test(dreamText);
   const languageInstruction = isSpanish
     ? "IMPORTANT: This dream is in SPANISH. Respond in SPANISH..."
     : // ... existing logic
   ```

4. **Test thoroughly**:
   - Switch to the new language
   - Verify all UI text is translated
   - Test dream interpretation in the new language

## Customizing the UI

### Changing Colors

Edit `constants/theme.js`:

```javascript
export const COLORS = {
  accent: {
    gold: '#YOUR_GOLD_COLOR',
    purple: '#YOUR_PURPLE_COLOR',
    // ... other colors
  },
};
```

### Changing Typography

```javascript
export const TYPOGRAPHY = {
  sizes: {
    h1: 32, // Change heading size
    body: 16, // Change body text size
    // ... other sizes
  },
};
```

### Adding Custom Fonts

1. Add font files to `assets/fonts/`
2. Update `app.config.js`:
   ```javascript
   {
     expo: {
       fonts: {
         'CustomFont-Regular': './assets/fonts/CustomFont-Regular.ttf',
       },
     },
   }
   ```
3. Use in styles:
   ```javascript
   {
     fontFamily: 'CustomFont-Regular',
   }
   ```

## Best Practices

### State Management

- **Use Context for global state** (dreams, user profile, premium status)
- **Use local state for UI state** (modal visibility, input values)
- **Always persist important data** to AsyncStorage

### Error Handling

- **Always wrap async operations** in try-catch
- **Show user-friendly error messages** via Toast
- **Log errors to console** for debugging
- **Never expose API errors** directly to users

Example:
```javascript
try {
  await somethingThatMightFail();
  toast.show({
    type: 'success',
    title: t('success'),
    message: t('operationSuccessful'),
  });
} catch (error) {
  console.error('Error:', error);
  toast.show({
    type: 'error',
    title: t('error'),
    message: t('operationFailed'),
  });
}
```

### Performance

- **Use React.memo** for expensive components
- **Use useCallback** for functions passed as props
- **Use useMemo** for expensive calculations
- **Avoid inline functions** in render methods
- **Use FlatList** for long lists (not ScrollView)

### Accessibility

- **Add accessibilityLabel** to all interactive elements
- **Add accessibilityHint** for complex interactions
- **Test with screen readers** (iOS VoiceOver, Android TalkBack)
- **Ensure sufficient color contrast** (WCAG AA minimum)

### Security

- **Never hardcode API keys** in code
- **Always use environment variables**
- **Validate all user inputs**
- **Sanitize data before displaying**
- **Keep dependencies updated**

## Testing Your Changes

### Manual Testing Checklist

- [ ] Test on iOS simulator
- [ ] Test on Android emulator
- [ ] Test on real iOS device
- [ ] Test on real Android device
- [ ] Test with different languages
- [ ] Test with different personas
- [ ] Test premium features
- [ ] Test offline behavior
- [ ] Test error scenarios

### Before Committing

1. **Remove console.logs** (or make them conditional)
2. **Remove commented code**
3. **Format code** consistently
4. **Update documentation** if needed
5. **Test thoroughly**

## Getting Help

If you need help with customization:

1. Check the [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
2. Review existing code for patterns
3. Check React Native and Expo documentation
4. Review OpenAI and RevenueCat documentation

---

**Happy customizing! 🎨**
