# DreamSight Architecture

This document provides a technical overview of the DreamSight application architecture, design patterns, and implementation details.

## Table of Contents

1. [Technology Stack](#technology-stack)
2. [Project Structure](#project-structure)
3. [State Management](#state-management)
4. [Navigation](#navigation)
5. [API Integration](#api-integration)
6. [Data Flow](#data-flow)
7. [Design System](#design-system)
8. [Internationalization](#internationalization)

## Technology Stack

### Core Framework
- **React Native 0.81**: Cross-platform mobile development
- **Expo 54**: Development framework and build tools
- **Expo Router 6**: File-based routing system

### State Management
- **React Context API**: Global state management
- **AsyncStorage**: Local data persistence
- **React Hooks**: Component-level state

### External Services
- **OpenAI API**: GPT-4 for dream interpretation, DALL-E for image generation
- **RevenueCat**: Subscription and in-app purchase management

### UI & Styling
- **React Native StyleSheet**: Component styling
- **Expo Linear Gradient**: Gradient backgrounds
- **Expo Blur**: Glassmorphism effects
- **Lucide React Native**: Icon library

## Project Structure

```
DreamSight/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Tab-based navigation
│   │   ├── _layout.js           # Tab navigator configuration
│   │   ├── index.js             # Home screen (dream input)
│   │   ├── journal.js           # Dream journal with filtering
│   │   └── profile.js           # User profile and settings
│   ├── _layout.js               # Root layout with providers
│   ├── chat.js                  # Dream chat interface
│   ├── result.js                # Interpretation results
│   ├── premium.js               # Premium subscription screen
│   ├── onboarding.js            # First-time user onboarding
│   ├── gallery.js               # Dream image gallery
│   ├── about.js                 # About the app
│   ├── support.js               # Support information
│   ├── terms.js                 # Terms of service
│   └── privacy-policy.js        # Privacy policy
├── components/                   # Reusable components
│   ├── InterpreterModal.js      # Persona selection modal
│   └── Toast.js                 # Toast notification component
├── contexts/                     # React Context providers
│   ├── DreamContext.js          # Dream state and operations
│   └── ToastContext.js          # Toast notification state
├── services/                     # External service integrations
│   ├── openai.js                # OpenAI API wrapper
│   └── revenuecat.js            # RevenueCat SDK wrapper
├── config/                       # Configuration files
│   ├── api.js                   # API keys and configuration
│   └── revenuecat.js            # RevenueCat configuration
├── constants/                    # App-wide constants
│   └── theme.js                 # Design system tokens
├── utils/                        # Utility functions
│   ├── i18n.js                  # Internationalization
│   ├── avatarPresets.js         # Avatar options
│   └── onboarding.js            # Onboarding content
└── assets/                       # Static assets
    ├── images/                  # Image files
    ├── videos/                  # Video files
    └── fonts/                   # Custom fonts (if any)
```

## State Management

### DreamContext

The `DreamContext` is the primary state management solution for the app. It manages:

**State**:
- `dreams`: Array of all saved dreams
- `currentDream`: Currently selected dream for viewing/editing
- `lastInterpretationDate`: Date of last interpretation (for daily limit)
- `isPremiumUser`: Premium subscription status
- `premiumExpiryDate`: Premium subscription expiry date
- `userProfile`: User profile data (name, avatar)

**Operations**:
- `saveDream()`: Save or update a dream
- `deleteDream()`: Delete a dream
- `toggleFavorite()`: Toggle favorite status
- `saveReinterpretedDream()`: Save a reinterpreted version
- `checkDailyLimit()`: Check if user can interpret today
- `recordInterpretation()`: Record an interpretation
- `refreshPremiumStatus()`: Refresh premium status from RevenueCat
- `updateUserProfile()`: Update user profile
- `getStatistics()`: Calculate dream statistics

**Data Persistence**:
- Uses AsyncStorage for local persistence
- All operations automatically sync to storage
- Data is loaded on app startup

### ToastContext

Manages toast notifications throughout the app:

**Methods**:
- `show()`: Display a toast notification
- `hide()`: Hide current toast
- `showPersistent()`: Show a persistent loading toast

**Toast Types**:
- `success`: Green toast for success messages
- `error`: Red toast for error messages
- `warning`: Yellow toast for warnings
- `info`: Blue toast for information

## Navigation

### Expo Router

DreamSight uses Expo Router for file-based navigation:

**Navigation Structure**:
```
Root (_layout.js)
├── Tabs ((tabs)/_layout.js)
│   ├── Home (index.js)
│   ├── Journal (journal.js)
│   └── Profile (profile.js)
├── Chat (chat.js)
├── Result (result.js)
├── Premium (premium.js)
├── Onboarding (onboarding.js)
└── Other screens...
```

**Navigation Patterns**:
- **Stack Navigation**: For linear flows (home → result → chat)
- **Tab Navigation**: For main app sections
- **Modal Navigation**: For overlays (interpreter selection)

**Navigation Guards**:
- Premium screens check `isPremiumUser` and redirect to premium page if needed
- Onboarding shown only on first launch

## API Integration

### OpenAI Service

**File**: `services/openai.js`

**Functions**:
1. `interpretDream(dreamText, persona)`: Interpret a dream with selected persona
2. `chatWithDream(dreamText, interpretation, chatHistory)`: Chat about a dream
3. `generateDreamImage(dreamText, interpretation)`: Generate dream visualization

**Features**:
- Input validation to prevent prompt injection
- Automatic language detection (English/Turkish)
- Structured JSON responses
- Error handling with user-friendly messages

**API Configuration**:
- Model: gpt-4o-mini (configurable via .env)
- Temperature: 0.3 (low randomness for consistent interpretations)
- Max tokens: 1500 (sufficient for detailed interpretations)

### RevenueCat Service

**File**: `services/revenuecat.js`

**Functions**:
1. `initializeRevenueCat()`: Initialize SDK on app startup
2. `getOfferings()`: Fetch available subscription packages
3. `purchasePackage(package)`: Purchase a subscription
4. `restorePurchases()`: Restore previous purchases
5. `checkPremiumStatus()`: Check if user has premium access
6. `setupCustomerInfoListener(callback)`: Listen for purchase updates

**Integration Points**:
- Initialized in root `_layout.js`
- Premium status checked in `DreamContext`
- Purchase flow in `premium.js` screen

## Data Flow

### Dream Interpretation Flow

```
1. User enters dream text (app/(tabs)/index.js)
   ↓
2. Validation (min 20 chars, max 1500 chars)
   ↓
3. Check daily limit (DreamContext.checkDailyLimit)
   ↓
4. Call OpenAI API (services/openai.js)
   ↓
5. Parse and structure response
   ↓
6. Save to DreamContext (setCurrentDream)
   ↓
7. Navigate to result screen (app/result.js)
   ↓
8. Save to journal (DreamContext.saveDream)
   ↓
9. Persist to AsyncStorage
```

### Premium Purchase Flow

```
1. User taps premium button
   ↓
2. Navigate to premium screen (app/premium.js)
   ↓
3. Fetch offerings (RevenueCat.getOfferings)
   ↓
4. Display packages with prices
   ↓
5. User selects package
   ↓
6. Initiate purchase (RevenueCat.purchasePackage)
   ↓
7. Native payment sheet appears
   ↓
8. Purchase completes
   ↓
9. RevenueCat updates entitlements
   ↓
10. DreamContext refreshes premium status
    ↓
11. UI updates to show premium features
```

## Design System

### Theme Constants

**File**: `constants/theme.js`

**Design Tokens**:

```javascript
COLORS: {
  background: { primary, secondary, card },
  text: { primary, secondary, tertiary, button },
  accent: { gold, purple, cyan, blue },
  border: { light, medium },
  tags: { lucid, nightmare, messenger, subconscious, transformation }
}

TYPOGRAPHY: {
  sizes: { tiny, small, body, md, h3, h2, h1 },
  weights: { regular, medium, semibold, bold },
  lineHeights: { tight, normal, relaxed }
}

SPACING: {
  xs, sm, md, lg, xl, xxl, xxxl
}

RADIUS: {
  sm, md, lg, xl, pill
}

SHADOWS: {
  card, button, modal
}

GRADIENTS: {
  background, card, button
}
```

### Component Patterns

**Glassmorphism**:
- Used extensively for cards and modals
- Implemented with `expo-blur` BlurView
- Semi-transparent backgrounds with blur effect

**Animations**:
- Spring animations for modals and cards
- Pulse animations for loading states
- Smooth transitions between screens

## Internationalization

### i18n System

**File**: `utils/i18n.js`

**Supported Languages**:
- English (en)
- Turkish (tr)

**Features**:
- Automatic device language detection
- Manual language switching
- Persistent language preference
- Real-time UI updates on language change

**Usage**:
```javascript
import { t } from '../utils/i18n';

<Text>{t('homeTitle')}</Text>
```

**Adding a New Language**:
1. Add language code to `SUPPORTED_LANGUAGES`
2. Add translations to `translations` object
3. Test with `setLanguage('your-code')`

## Performance Considerations

### Optimization Strategies

1. **Lazy Loading**: Images and heavy components loaded on demand
2. **Memoization**: React.memo for expensive components
3. **Virtualization**: FlatList for long dream journal lists
4. **Debouncing**: Input validation debounced to reduce re-renders
5. **Caching**: AsyncStorage caching for API responses

### Bundle Size

- Total app size: ~50-60 MB (includes assets)
- JavaScript bundle: ~5-8 MB
- Assets: ~40-50 MB (videos, images)

## Security

### API Key Management

- All API keys stored in environment variables
- Never committed to version control
- Loaded at build time via `app.config.js`
- Validated on app startup

### Data Privacy

- All dream data stored locally (AsyncStorage)
- No server-side storage
- Only API calls to OpenAI and RevenueCat
- No analytics or tracking by default

### Input Validation

- Dream text validated before API calls
- Prompt injection prevention in OpenAI service
- Length limits enforced (20-1500 characters)
- Invalid content detection

## Testing Strategy

### Manual Testing

- Test all interpretation personas
- Test premium purchase flow (sandbox)
- Test dream journal CRUD operations
- Test multi-language support
- Test offline behavior

### Production Checklist

- [ ] Set `EXPO_PUBLIC_ENV=production`
- [ ] Disable debug logs
- [ ] Test with production RevenueCat keys
- [ ] Test on real devices (iOS and Android)
- [ ] Verify API rate limits
- [ ] Test subscription renewal/expiry
- [ ] Verify privacy policy and terms

## Deployment

### Build Process

1. **Configure**: Update `app.config.js` with production values
2. **Build**: Use EAS Build for iOS and Android
3. **Test**: Test builds on real devices
4. **Submit**: Submit to App Store and Play Store

### Environment Variables

**Development**:
```env
EXPO_PUBLIC_ENV=development
EXPO_PUBLIC_DEBUG_LOGS=true
```

**Production**:
```env
EXPO_PUBLIC_ENV=production
EXPO_PUBLIC_DEBUG_LOGS=false
```

## Future Enhancements

Potential areas for expansion:

1. **Backend Integration**: Optional cloud sync for dreams
2. **Social Features**: Share interpretations with friends
3. **Advanced Analytics**: Dream pattern analysis over time
4. **Voice Input**: Record dreams with voice
5. **Widgets**: iOS/Android home screen widgets
6. **Watch App**: Apple Watch companion app
7. **Export**: PDF export of dream journal

---

For more information, see:
- [README.md](README.md) - Getting started guide
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guidelines
