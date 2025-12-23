import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, I18nManager } from 'react-native';

// Translation strings
const translations = {
    en: {
        // Premium Screen
        premiumTitle: 'DreamSight Premium',
        premiumSubtitle: "Unlock your dream's deepest secrets",
        choosePlan: 'Choose Your Plan',
        monthly: 'Monthly',
        annual: 'Annual',
        lifetime: 'Lifetime',
        mostPopular: 'MOST POPULAR',
        bestValue: 'BEST VALUE',
        save: 'Save',
        freeTrialDays: '3-day free trial',
        oneTime: 'one-time',
        tryFree: 'Try Free for 3 Days',
        continue: 'Continue',
        cancelAnytime: 'Cancel anytime • No commitment',
        restorePurchases: 'Restore Purchases',
        terms: 'Terms',
        privacy: 'Privacy',
        premiumActive: "You're Premium! 🎉",
        premiumActiveDesc: 'Enjoy unlimited access to all features',
        backToDreams: 'Back to Dreams',

        // Premium Features
        premiumHeadline: 'Discover the Deep Meaning of Your Dreams',
        tryFreeTrial: 'Try Free for 7 Days',
        socialProof: '100,000+ dreams interpreted • 4.8★',
        switchToPremium: 'Switch to Premium',
        unlimitedInterpretations: 'Unlimited dream interpretations',
        aiConversations: 'AI-powered dream conversations',
        visualizeDreams: 'Visualize your dreams with AI',
        allStyles: 'Access all interpretation styles',

        // Profile Screen
        profile: 'Profile',
        dreamJourneyProgress: 'DREAM JOURNEY PROGRESS',
        nextRank: 'Next rank',
        moreDreams: 'more dreams to next level',
        moreDream: 'more dream to next level',
        keyStats: 'KEY STATS',
        dreams: 'Dreams',
        lucidRate: 'Lucid Rate',
        account: 'ACCOUNT',
        subscriptions: 'Subscriptions',
        premiumActiveShort: 'Premium Active',
        freePlan: 'Free Plan',
        preferences: 'PREFERENCES',
        appearance: 'Appearance',
        dark: 'Dark',
        language: 'Language',
        helpSupport: 'Help & Support',
        clearHistory: 'Clear History',
        alerts: 'Alerts',
        on: 'On',
        off: 'Off',
        privacyLabel: 'Privacy',
        visible: 'Visible',
        hidden: 'Hidden',

        // Mystical Level Titles (Progressive System)
        level1: 'Awakening Soul',
        level2: 'Dream Seeker',
        level3: 'Astral Wanderer',
        level4: 'Vision Keeper',
        level5: 'Mystic Apprentice',
        level6: 'Dream Weaver',
        level7: 'Ethereal Guide',
        level8: 'Cosmic Traveler',
        level9: 'Spirit Walker',
        level10: 'Oracle Initiate',
        level11: 'Celestial Sage',
        level12: 'Dream Master',
        level13: 'Astral Sovereign',
        level14: 'Mystic Oracle',
        level15: 'Ethereal Luminary',
        level16: 'Cosmic Seer',
        level17: 'Divine Visionary',
        level18: 'Transcendent One',
        level19: 'Eternal Dreamer',
        level20: 'Ascended Master',

        // Home Screen
        homeTitle: 'What did you see tonight?',
        homeSubtitle: 'Unlock the hidden messages of your subconscious',
        dreamPlaceholder: 'I was flying over a golden city, but my wings were heavy...',
        chooseInterpreter: 'CHOOSE INTERPRETER',
        chooseGuide: 'CHOOSE GUIDE',
        startWithGuide: 'Start with your guide',
        interpreting: 'Interpreting...',
        continueWithPremium: 'Continue with Premium',
        interpretDream: 'Interpret Dream',
        dailyLimitReached: 'Daily free interpretation used',
        privacyEncrypted: 'Private & Encrypted by AI Mysticism',
        dreamRequired: 'Dream Required',
        pleaseDream: 'Please write your dream.',
        error: 'Error',
        interpretError: 'An error occurred while interpreting the dream. Please try again.',

        // Personas
        mysticGuide: '🔮 Mystic Guide',
        mysticGuideDesc: 'Mysterious and deep interpretations',
        psychologicalAnalysis: '🧠 Psychological Analysis',
        psychologicalAnalysisDesc: 'Freud & Jung perspective',
        islamicInterpretation: '🕌 Islamic Interpretation',
        islamicInterpretationDesc: 'Ibn Sirin method',
        cosmicMessage: '🪐 Cosmic Message',
        cosmicMessageDesc: 'Astrology & energy',
        dreamOracle: '🌙 Dream Oracle',
        dreamOracleDesc: 'Traditional dream symbolism',
        kabbalisticWisdom: '🔯 Kabbalistic Wisdom',
        kabbalisticWisdomDesc: 'Jewish mystical tradition',
        shamanicJourney: '⚡ Shamanic Journey',
        shamanicJourneyDesc: 'Indigenous spiritual practices',
        tarotReading: '🎴 Tarot Reading',
        tarotReadingDesc: 'Archetypal symbolism',
        vedicInsight: '🧘 Vedic Insight',
        vedicInsightDesc: 'Hindu & Yogic perspective',

        // Reinterpret Modal
        reinterpretYourDream: 'Reinterpret Your Dream',
        chooseDifferentGuide: 'Choose a different guide for a fresh perspective',
        reinterpretButton: 'Reinterpret',
        reinterpreting: 'Reinterpreting...',
        creatingNewInterpretation: 'Creating new interpretation with your selected guide',
        creatingInterpretation: 'Creating new interpretation...',
        reinterpretSuccess: 'Success!',
        newInterpretationSaved: 'New interpretation saved to your journal',
        reinterpretError: 'Error',
        reinterpretFailed: 'Failed to reinterpret dream. Please try again.',

        // Journal Screen
        journal: 'Journal',
        allDreams: 'All Dreams',
        lucidDreams: 'Lucid',
        nightmares: 'Nightmares',
        recurring: 'Recurring',
        noDreamsYet: 'No dreams yet',
        startJourney: 'Start your dream journey by interpreting your first dream',
        filterBy: 'Filter by',
        sortBy: 'Sort by',
        newest: 'Newest',
        oldest: 'Oldest',
        searchDreams: 'Search dreams...',
        tapToExpand: 'Tap to expand',
        upgradeForVisualization: 'Upgrade for full visualization',
        insightScoreInfo: 'Insight Score measures the depth and clarity of your dream interpretation based on symbolism, emotional resonance, and personal relevance.',

        // Dream Types
        dreamTypeAll: 'All Dreams',
        dreamTypeLucid: 'Lucid',
        dreamTypeNightmare: 'Nightmare',
        dreamTypeMessenger: 'Messenger',
        dreamTypeSubconscious: 'Subconscious',
        dreamTypeTransformation: 'Transformation',

        // Result Screen
        dreamInterpretation: 'Dream Interpretation',
        keySymbols: 'KEY SYMBOLS',
        emotionalTone: 'EMOTIONAL TONE',
        chatWithAI: 'Chat with AI',
        chatWithDream: 'Chat with Dream',
        saveToJournal: 'Save to Journal',
        share: 'Share',
        backToHome: 'Back to Home',
        saved: 'Saved!',
        dreamSaved: 'Dream saved to journal',
        viewImage: 'View Image',
        visualizeDream: 'Visualize Dream',
        generating: 'Generating...',
        saving: 'Saving...',
        selectInterpreter: 'Select Interpreter',
        reinterpretDream: 'Reinterpret your dream from a different perspective',
        cancel: 'Cancel',
        close: 'Close',

        // Onboarding
        getStarted: 'Get Started',
        next: 'Next',
        skip: 'Skip',

        // Result Screen - Re-interpretation Modal
        newInterpretation: 'New Interpretation',
        reinterpretPrompt: 'Reinterpret your dream from a different perspective',
        premium: 'Premium',

        // Persona Names
        personaMystic: '🔮 Mystic Guide',
        personaPsychological: '🧠 Psychological Analysis',
        personaIslamic: '🕌 Islamic Interpretation',
        personaCosmic: '🪐 Cosmic Message',

        // Tab Navigation
        home: 'Home',
        journal: 'Journal',
        profile: 'Profile',

        // Error Messages
        invalidContent: 'Please describe an actual dream. Random questions, sports scores, or other topics cannot be interpreted.',
        interpretError: 'An error occurred while interpreting the dream. Please try again.',
        dreamTooShort: 'Dream Too Short',
        dreamTooShortMessage: 'Please describe your dream in more detail (at least 20 characters).',
        dreamTooLong: 'Dream Too Long',
        dreamTooLongMessage: 'Please shorten your dream (maximum 1500 characters).',

        // Delete Dream
        deleteDream: 'Delete Dream',
        deleteDreamConfirm: 'Are you sure you want to delete this dream? This action cannot be undone.',
        delete: 'Delete',
        deleted: 'Deleted',
        dreamDeleted: 'Dream deleted successfully',
        deleteFailed: 'Failed to delete dream',

        // Gallery
        gallery: 'Gallery',
        visualization: 'visualization',
        visualizations: 'visualizations',
        noImages: 'No Images Yet',
        noImagesMessage: 'Create dream visualizations to see them here',
        premiumFeature: 'Premium Feature',
        galleryPremiumMessage: 'Upgrade to Premium to access your dream visualization gallery',
        upgradeToPremium: 'Upgrade to Premium',
        downloaded: 'Downloaded',
        imageSaved: 'Image saved to gallery',
        downloadFailed: 'Failed to download image',
        permissionRequired: 'Permission Required',
        storagePermissionMessage: 'Storage permission is required to save images.',

        // Save Before Visualize
        saveRequired: 'Save Required',
        saveBeforeVisualize: 'Please save the dream to your journal before creating a visualization.',

        // Profile Statistics
        totalDreams: 'Total Dreams',
        lucidRate: 'Lucid Rate',
        mostCommonSymbol: 'Most Common',
        avgInsightScore: 'Avg Insight',
        currentStreak: 'Streak',
        thisMonth: 'This Month',
        days: 'days',
        noSymbols: 'No symbols',
        dreamJourneyProgress: 'Dream Journey Progress',
        keyStats: 'Key Stats',
        insightScore: 'Insight Score',
        analysisId: 'Analysis ID',
        reliability: 'Reliability',

        // Avatar
        changeAvatar: 'Change Avatar',
        chooseAvatar: 'Choose Your Avatar',
        uploadPhoto: 'Upload Photo',
        mysticalAvatars: 'Mystical Avatars',
        editName: 'Edit Name',
        yourName: 'Your Name',
        saveName: 'Save',

        // Progress
        nextRank: 'Next Rank',
        moreDream: 'more dream',
        moreDreams: 'more dreams',
        almostThere: 'Almost there!',
        keepGoing: 'Keep going!',

        // Settings Groups
        account: 'Account',
        accountSettings: 'Account',
        appSettings: 'App Settings',

        // Success/Error Messages
        success: 'Success',
        avatarChanged: 'Avatar updated successfully',
        avatarChangeFailed: 'Failed to update avatar',
        nameUpdated: 'Name updated successfully',
        nameUpdateFailed: 'Failed to update name',
        reinterpretSuccess: 'Reinterpretation Complete',
        reinterpretFailed: 'Failed to reinterpret dream',
        addedToFavorites: 'Added to favorites',
        removedFromFavorites: 'Removed from favorites',
        favoriteFailed: 'Failed to update favorite',
        deleteFailed: 'Failed to delete dream',
        chatError: 'Failed to get response. Please try again.',

        // Premium Expiry
        activeUntil: 'Active until',

        // Chat Screen
        chatWithDream: 'Chat with Dream',
        dream: 'Dream',
        yourDream: 'YOUR DREAM',
        dreamInterpretationLabel: 'DREAM INTERPRETATION',
        chatLabel: 'CHAT',
        askAboutDream: 'Ask questions about your dream...',
        askSomethingAboutDream: 'Ask something about your dream...',
        dreamSaveFailed: 'Failed to save dream. Please try again.',

        // Accessibility Labels
        goBack: 'Go back',
        sendMessage: 'Send message',
        chatInput: 'Chat input',
        typeYourQuestion: 'Type your question here',
        confirmSelection: 'Confirm selection',
        dreamInput: 'Dream input',
        enterYourDream: 'Enter your dream here',
    },
    tr: {
        // Premium Screen
        premiumTitle: 'DreamSight Premium',
        premiumSubtitle: 'Rüyalarının en derin sırlarını aç',
        choosePlan: 'Planını Seç',
        monthly: 'Aylık',
        annual: 'Yıllık',
        lifetime: 'Ömür Boyu',
        mostPopular: 'EN POPÜLER',
        bestValue: 'EN İYİ DEĞER',
        save: 'Tasarruf',
        freeTrialDays: '3 gün ücretsiz deneme',
        oneTime: 'tek seferlik',
        tryFree: '3 Gün Ücretsiz Dene',
        continue: 'Devam Et',
        cancelAnytime: 'İstediğin zaman iptal et • Taahhüt yok',
        restorePurchases: 'Satın Almaları Geri Yükle',
        terms: 'Şartlar',
        privacy: 'Gizlilik',
        premiumActive: 'Premium Üyesin! 🎉',
        premiumActiveDesc: 'Tüm özelliklere sınırsız erişimin var',
        backToDreams: 'Rüyalara Dön',

        // Premium Features
        premiumHeadline: 'Rüyalarının Derin Anlamını Keşfet',
        tryFreeTrial: '7 Gün Ücretsiz Dene',
        socialProof: '100.000+ rüya yorumlandı • 4.8★',
        switchToPremium: 'Premium\'a Geç',
        unlimitedInterpretations: 'Sınırsız rüya yorumu',
        aiConversations: 'Yapay zeka destekli rüya sohbetleri',
        visualizeDreams: 'Rüyalarını yapay zeka ile görselleştir',
        allStyles: 'Tüm yorum stillerine erişim',

        // Profile Screen
        profile: 'Profil',
        dreamJourneyProgress: 'RÜYA YOLCULUĞU İLERLEMESİ',
        nextRank: 'Sonraki seviye',
        moreDreams: 'rüya daha',
        moreDream: 'rüya daha',
        keyStats: 'ÖNEMLİ İSTATİSTİKLER',
        dreams: 'Rüya',
        lucidRate: 'Lucid Oranı',
        account: 'HESAP',
        subscriptions: 'Abonelikler',
        premiumActiveShort: 'Premium Aktif',
        freePlan: 'Ücretsiz Plan',
        preferences: 'TERCİHLER',
        appearance: 'Görünüm',
        dark: 'Koyu',
        language: 'Dil',
        helpSupport: 'Yardım & Destek',
        clearHistory: 'Geçmişi Temizle',
        alerts: 'Bildirimler',
        on: 'Açık',
        off: 'Kapalı',
        privacyLabel: 'Gizlilik',
        visible: 'Görünür',
        hidden: 'Gizli',

        // Mystical Level Titles (Progressive System)
        level1: 'Uyanış Ruhu',
        level2: 'Rüya Arayıcısı',
        level3: 'Astral Gezgin',
        level4: 'Vizyon Koruyucusu',
        level5: 'Mistik Çırak',
        level6: 'Rüya Dokuyucu',
        level7: 'Eterik Rehber',
        level8: 'Kozmik Yolcu',
        level9: 'Ruh Yürüyücüsü',
        level10: 'Kahin Adayı',
        level11: 'Göksel Bilge',
        level12: 'Rüya Ustası',
        level13: 'Astral Hükümdar',
        level14: 'Mistik Kahin',
        level15: 'Eterik Aydınlanmış',
        level16: 'Kozmik Bilici',
        level17: 'İlahi Vizyoner',
        level18: 'Aşkın Varlık',
        level19: 'Sonsuz Rüya Gören',
        level20: 'Yükselmiş Usta',

        // Home Screen
        homeTitle: 'Bu gece ne gördün?',
        homeSubtitle: 'Bilinçaltının gizli mesajlarını aç',
        dreamPlaceholder: 'Altın bir şehrin üzerinde uçuyordum, ama kanatlarım ağırdı...',
        chooseInterpreter: 'YORUMCU SEÇİN',
        chooseGuide: 'REHBERİNİ SEÇ',
        startWithGuide: 'Bu rehberle başla',
        interpreting: 'Yorumlanıyor...',
        continueWithPremium: 'Premium ile Devam Et',
        interpretDream: 'Rüyayı Yorumla',
        dailyLimitReached: 'Günlük ücretsiz yorumunuzu kullandınız',
        privacyEncrypted: 'Yapay Zeka ile Özel ve Şifreli',
        dreamRequired: 'Rüya Gerekli',
        pleaseDream: 'Lütfen rüyanızı yazın.',
        error: 'Hata',
        interpretError: 'Rüya yorumlanırken bir hata oluştu. Lütfen tekrar deneyin.',

        // Personas
        mysticGuide: '🔮 Mistik Rehber',
        mysticGuideDesc: 'Gizemli ve derin yorumlar',
        psychologicalAnalysis: '🧠 Psikolojik Analiz',
        psychologicalAnalysisDesc: 'Freud & Jung perspektifi',
        islamicInterpretation: '🕌 İslami Tabir',
        islamicInterpretationDesc: 'İbni Sirin metodu',
        cosmicMessage: '🪐 Kozmik Mesaj',
        cosmicMessageDesc: 'Astroloji & enerji',
        dreamOracle: '🌙 Rüya Kahini',
        dreamOracleDesc: 'Geleneksel rüya sembolleri',
        kabbalisticWisdom: '🔯 Kabalistik Bilgelik',
        kabbalisticWisdomDesc: 'Yahudi mistik geleneği',
        shamanicJourney: '⚡ Şamanik Yolculuk',
        shamanicJourneyDesc: 'Yerli ruhsal pratikler',
        tarotReading: '🎴 Tarot Yorumu',
        tarotReadingDesc: 'Arketipsel sembolizm',
        vedicInsight: '🧘 Vedik İçgörü',
        vedicInsightDesc: 'Hindu & Yoga perspektifi',

        // Reinterpret Modal
        reinterpretYourDream: 'Rüyanızı Yeniden Yorumlayın',
        chooseDifferentGuide: 'Farklı bir rehber seçerek yeni bir bakış açısı kazanın',
        reinterpretButton: 'Yeniden Yorumla',
        reinterpreting: 'Yorumlanıyor...',
        creatingNewInterpretation: 'Seçtiğiniz rehber ile yeni yorum oluşturuluyor',
        creatingInterpretation: 'Yeni yorum oluşturuluyor...',
        reinterpretSuccess: 'Başarılı!',
        newInterpretationSaved: 'Yeni yorum günlüğünüze kaydedildi',
        reinterpretError: 'Hata',
        reinterpretFailed: 'Rüya yeniden yorumlanamadı. Lütfen tekrar deneyin.',

        // Journal Screen
        journal: 'Günlük',
        allDreams: 'Tüm Rüyalar',
        lucidDreams: 'Lucid',
        nightmares: 'Kabuslar',
        recurring: 'Tekrarlayan',
        noDreamsYet: 'Henüz rüya yok',
        startJourney: 'İlk rüyanı yorumlayarak rüya yolculuğuna başla',
        filterBy: 'Filtrele',
        sortBy: 'Sırala',
        newest: 'En Yeni',
        oldest: 'En Eski',
        searchDreams: 'Rüya ara...',
        tapToExpand: 'Genişletmek için dokun',
        upgradeForVisualization: 'Tam görselleştirme için yükselt',
        insightScoreInfo: 'İçgörü Skoru, sembolizm, duygusal rezonans ve kişisel alakaya dayalı olarak rüya yorumunuzun derinliğini ve netliğini ölçer.',

        // Dream Types
        dreamTypeAll: 'Tüm Rüyalar',
        dreamTypeLucid: 'Lucid',
        dreamTypeNightmare: 'Kabus',
        dreamTypeMessenger: 'Haberci',
        dreamTypeSubconscious: 'Bilinçaltı',
        dreamTypeTransformation: 'Dönüşüm',

        // Result Screen
        dreamInterpretation: 'Rüya Yorumu',
        keySymbols: 'ÖNEMLİ SEMBOLLER',
        emotionalTone: 'DUYGUSAL TON',
        chatWithAI: 'AI ile Sohbet',
        chatWithDream: 'Rüya ile Sohbet',
        saveToJournal: 'Günlüğe Kaydet',
        share: 'Paylaş',
        backToHome: 'Ana Sayfaya Dön',
        saved: 'Kaydedildi!',
        dreamSaved: 'Rüya günlüğe kaydedildi',
        viewImage: 'Görsele Bak',
        visualizeDream: 'Rüyayı Görselleştir',
        generating: 'Oluşturuluyor...',
        saving: 'Kaydediliyor...',
        selectInterpreter: 'Yorumcu Seçin',
        reinterpretDream: 'Rüyanızı farklı bir perspektiften yorumlayın',
        cancel: 'İptal',
        close: 'Kapat',

        // Onboarding
        getStarted: 'Başlayalım',
        next: 'İleri',
        skip: 'Geç',

        // Result Screen - Re-interpretation Modal
        newInterpretation: 'Yeni Yorumlama',
        reinterpretPrompt: 'Rüyanızı farklı bir perspektiften yorumlayın',
        premium: 'Premium',

        // Persona Names
        personaMystic: '🔮 Mistik Rehber',
        personaPsychological: '🧠 Psikolojik Analiz',
        personaIslamic: '🕌 İslami Tabir',
        personaCosmic: '🪐 Kozmik Mesaj',

        // Tab Navigation
        home: 'Ana Sayfa',
        journal: 'Günlük',
        profile: 'Profil',

        // Error Messages
        invalidContent: 'Lütfen gerçek bir rüya anlatın. Rastgele sorular, spor skorları veya diğer konular yorumlanamaz.',
        interpretError: 'Rüya yorumlanırken bir hata oluştu. Lütfen tekrar deneyin.',
        dreamTooShort: 'Rüya Çok Kısa',
        dreamTooShortMessage: 'Lütfen rüyanızı daha detaylı anlatın (en az 20 karakter).',
        dreamTooLong: 'Rüya Çok Uzun',
        dreamTooLongMessage: 'Lütfen rüyanızı kısaltın (maksimum 1500 karakter).',

        // Delete Dream
        deleteDream: 'Rüyayı Sil',
        deleteDreamConfirm: 'Bu rüyayı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
        delete: 'Sil',
        deleted: 'Silindi',
        dreamDeleted: 'Rüya başarıyla silindi',
        deleteFailed: 'Rüya silinemedi',

        // Gallery
        gallery: 'Galeri',
        visualization: 'görselleştirme',
        visualizations: 'görselleştirme',
        noImages: 'Henüz Görsel Yok',
        noImagesMessage: 'Rüya görselleştirmeleri oluşturun, burada görün',
        premiumFeature: 'Premium Özellik',
        galleryPremiumMessage: 'Rüya görselleştirme galerinize erişmek için Premium\'a yükseltin',
        upgradeToPremium: 'Premium\'a Yükselt',
        downloaded: 'İndirildi',
        imageSaved: 'Görsel galeriye kaydedildi',
        downloadFailed: 'Görsel indirilemedi',
        permissionRequired: 'İzin Gerekli',
        storagePermissionMessage: 'Görselleri kaydetmek için depolama izni gereklidir.',

        // Save Before Visualize
        saveRequired: 'Kayıt Gerekli',
        saveBeforeVisualize: 'Görselleştirme oluşturmadan önce lütfen rüyayı günlüğünüze kaydedin.',

        // Profile Statistics
        totalDreams: 'Toplam Rüya',
        lucidRate: 'Lucid Oranı',
        mostCommonSymbol: 'En Sık Sembol',
        avgInsightScore: 'Ort. Skor',
        currentStreak: 'Seri',
        thisMonth: 'Bu Ay',
        days: 'gün',
        noSymbols: 'Sembol yok',
        dreamJourneyProgress: 'Rüya Yolculuğu İlerlemesi',
        keyStats: 'Önemli İstatistikler',
        insightScore: 'İçgörü Puanı',
        analysisId: 'Analiz ID',
        reliability: 'Güvenilirlik',

        // Avatar
        changeAvatar: 'Avatar Değiştir',
        chooseAvatar: 'Avatar Seç',
        uploadPhoto: 'Fotoğraf Yükle',
        mysticalAvatars: 'Mistik Avatarlar',
        editName: 'İsim Düzenle',
        yourName: 'İsminiz',
        saveName: 'Kaydet',

        // Progress
        nextRank: 'Sonraki Seviye',
        moreDream: 'rüya daha',
        moreDreams: 'rüya daha',
        almostThere: 'Neredeyse orada!',
        keepGoing: 'Devam et!',

        // Settings Groups
        account: 'Hesap',
        accountSettings: 'Hesap',
        appSettings: 'Uygulama Ayarları',

        // Success/Error Messages
        success: 'Başarılı',
        avatarChanged: 'Avatar başarıyla güncellendi',
        avatarChangeFailed: 'Avatar güncellenemedi',
        nameUpdated: 'İsim başarıyla güncellendi',
        nameUpdateFailed: 'İsim güncellenemedi',
        reinterpretSuccess: 'Yeniden Yorumlama Tamamlandı',
        reinterpretFailed: 'Rüya yeniden yorumlanamadı',
        addedToFavorites: 'Favorilere eklendi',
        removedFromFavorites: 'Favorilerden çıkarıldı',
        favoriteFailed: 'Favori güncellenemedi',
        deleteFailed: 'Rüya silinemedi',
        chatError: 'Yanıt alınamadı. Lütfen tekrar deneyin.',

        // Premium Expiry
        activeUntil: 'Aktif: ',

        // Chat Screen
        chatWithDream: 'Rüya ile Sohbet',
        dream: 'Rüya',
        yourDream: 'RÜYANIZ',
        dreamInterpretationLabel: 'RÜYA YORUMU',
        chatLabel: 'SOHBET',
        askAboutDream: 'Rüyanız hakkında sorular sorun...',
        askSomethingAboutDream: 'Rüyanız hakkında bir şey sorun...',
        dreamSaveFailed: 'Rüya kaydedilemedi. Lütfen tekrar deneyin.',

        // Accessibility Labels
        goBack: 'Geri dön',
        sendMessage: 'Mesaj gönder',
        chatInput: 'Sohbet girişi',
        typeYourQuestion: 'Sorunuzu buraya yazın',
        confirmSelection: 'Seçimi onayla',
        dreamInput: 'Rüya girişi',
        enterYourDream: 'Rüyanızı buraya girin',
    },
};

// Get device language
const getDeviceLanguage = () => {
    try {
        // Use Intl API for reliable cross-platform locale detection
        const locale = Intl.DateTimeFormat().resolvedOptions().locale;

        console.log('🌍 Device locale detected:', locale);

        if (locale) {
            // Extract language and region code (e.g., 'en-TR' -> 'en', 'TR')
            const parts = locale.split(/[-_]/);
            const langCode = parts[0].toLowerCase();
            const regionCode = parts[1]?.toUpperCase();

            console.log('🌍 Language code extracted:', langCode);
            console.log('🌍 Region code extracted:', regionCode);

            // If region is Turkey (TR), use Turkish regardless of language setting
            // Otherwise, use Turkish if language is Turkish
            const shouldUseTurkish = regionCode === 'TR' || langCode === 'tr';

            console.log('🌍 Will use language:', shouldUseTurkish ? 'tr' : 'en');

            return shouldUseTurkish ? 'tr' : 'en';
        }
    } catch (error) {
        console.log('❌ Error detecting device language:', error);
    }

    // Default to English
    console.log('🌍 Defaulting to English');
    return 'en';
};
// Current language state
let currentLanguage = getDeviceLanguage();

// Listeners for language changes
const listeners = new Set();

// Get translation
export const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
};

// Set language and notify all listeners
export const setLanguage = async (lang) => {
    if (translations[lang]) {
        currentLanguage = lang;
        await AsyncStorage.setItem('appLanguage', lang);

        // Notify all listeners
        listeners.forEach(listener => listener(lang));
    }
};

// Subscribe to language changes
export const useLanguageChange = (callback) => {
    listeners.add(callback);
    return () => listeners.delete(callback);
};

// Get current language
export const getCurrentLanguage = () => currentLanguage;

// Initialize language from storage
export const initLanguage = async () => {
    try {
        const saved = await AsyncStorage.getItem('appLanguage');
        console.log('💾 Saved language from storage:', saved);

        if (saved && translations[saved]) {
            currentLanguage = saved;
            console.log('✅ Using saved language:', saved);
        } else {
            // No saved preference, use device language
            currentLanguage = getDeviceLanguage();
            console.log('✅ Using device language:', currentLanguage);
        }
    } catch (error) {
        console.error('❌ Error loading language:', error);
        currentLanguage = getDeviceLanguage();
    }
};

export default {
    t,
    setLanguage,
    getCurrentLanguage,
    initLanguage,
    useLanguageChange,
};
