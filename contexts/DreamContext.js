import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkPremiumStatus, setupCustomerInfoListener } from '../services/revenuecat';

const DreamContext = createContext();

export const useDreams = () => {
  const context = useContext(DreamContext);
  if (!context) {
    throw new Error('useDreams must be used within DreamProvider');
  }
  return context;
};

export const DreamProvider = ({ children }) => {
  const [dreams, setDreams] = useState([]);
  const [currentDream, setCurrentDream] = useState(null);
  const [lastInterpretationDate, setLastInterpretationDate] = useState(null);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [isLoadingPremium, setIsLoadingPremium] = useState(true);
  const [premiumExpiryDate, setPremiumExpiryDate] = useState(null);
  const [userProfile, setUserProfile] = useState({
    name: 'DreamSight User',
    avatar: 'moon',
    avatarType: 'preset' // 'preset' or 'custom'
  });

  // Load dreams, interpretation date, and user profile from AsyncStorage on mount
  useEffect(() => {
    loadDreams();
    loadInterpretationDate();
    loadUserProfile();

    // Delay premium status check to ensure RevenueCat is initialized
    const timer = setTimeout(() => {
      loadPremiumStatus();

      // Setup listener for premium status changes
      try {
        setupCustomerInfoListener((customerInfo) => {
          const isPremium = typeof customerInfo.entitlements.active['DreamSight Pro'] !== 'undefined';
          setIsPremiumUser(isPremium);
          console.log('🔔 Premium status updated:', isPremium);
        });
      } catch (error) {
        console.log('⚠️ Customer info listener not available yet');
      }
    }, 1000); // Wait 1 second for RevenueCat to initialize

    return () => clearTimeout(timer);
  }, []);

  const loadDreams = async () => {
    try {
      const stored = await AsyncStorage.getItem('dreams');
      if (stored) {
        setDreams(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading dreams:', error);
    }
  };

  const loadInterpretationDate = async () => {
    try {
      const stored = await AsyncStorage.getItem('lastInterpretationDate');
      if (stored) {
        setLastInterpretationDate(stored);
      }
    } catch (error) {
      console.error('Error loading interpretation date:', error);
    }
  };

  const loadUserProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem('userProfile');
      if (stored) {
        setUserProfile(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      const newProfile = { ...userProfile, ...updates };
      await AsyncStorage.setItem('userProfile', JSON.stringify(newProfile));
      setUserProfile(newProfile);
      return true;
    } catch (error) {
      // Throw error so UI can show toast
      throw new Error('Failed to update profile');
    }
  };

  const loadPremiumStatus = async (forceRevenueCat = false) => {
    try {
      setIsLoadingPremium(true);

      // Check for manual override first (for testing) - unless forced to check RevenueCat
      if (!forceRevenueCat) {
        const manualOverride = await AsyncStorage.getItem('manualPremiumOverride');
        if (manualOverride !== null) {
          const isPremium = JSON.parse(manualOverride);
          console.log('🧪 Using manual premium override:', isPremium);
          setIsPremiumUser(isPremium);
          setIsLoadingPremium(false);
          return isPremium;
        }
      }

      // Check RevenueCat
      const { isPremium, expiryDate } = await checkPremiumStatus();
      console.log('👤 RevenueCat premium status:', isPremium);
      setIsPremiumUser(isPremium);
      setPremiumExpiryDate(expiryDate);
      setIsLoadingPremium(false);
      return isPremium;
    } catch (error) {
      console.error('Error loading premium status:', error);
      setIsPremiumUser(false);
      setIsLoadingPremium(false);
      return false;
    }
  };

  // Premium activation is now handled by RevenueCat purchases
  // Use purchasePackage from revenuecat service instead

  const recordInterpretation = async () => {
    try {
      const today = new Date().toDateString();
      setLastInterpretationDate(today);
      await AsyncStorage.setItem('lastInterpretationDate', today);
    } catch (error) {
      console.error('Error recording interpretation:', error);
      throw error;
    }
  };

  const checkDailyLimit = () => {
    // Premium users have unlimited access
    if (isPremiumUser) {
      return { hasLimit: false, canInterpret: true };
    }

    // No interpretation yet today
    if (!lastInterpretationDate) {
      return { hasLimit: false, canInterpret: true };
    }

    // Check if last interpretation was today
    const today = new Date().toDateString();
    const isToday = lastInterpretationDate === today;

    return {
      hasLimit: isToday,
      canInterpret: !isToday,
    };
  };

  const saveDream = async (dreamData) => {
    try {
      // Check if this is an update (has existing id) or new dream
      if (dreamData.id) {
        // Update existing dream
        const updatedDreams = dreams.map(d =>
          d.id === dreamData.id ? { ...d, ...dreamData } : d
        );
        setDreams(updatedDreams);
        await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
        return dreamData;
      } else {
        // Create new dream
        const newDream = {
          id: Date.now().toString(),
          ...dreamData,
          createdAt: new Date().toISOString(),
        };

        const updatedDreams = [newDream, ...dreams];
        setDreams(updatedDreams);
        await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));

        return newDream;
      }
    } catch (error) {
      console.error('Error saving dream:', error);
      throw error;
    }
  };

  const deleteDream = async (dreamId) => {
    try {
      const updatedDreams = dreams.filter(d => d.id !== dreamId);
      setDreams(updatedDreams);
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
    } catch (error) {
      // Throw error so UI can show toast
      throw new Error('Failed to delete dream');
    }
  };

  const clearAllDreams = async () => {
    try {
      setDreams([]);
      await AsyncStorage.removeItem('dreams');
    } catch (error) {
      console.error('Error clearing dreams:', error);
      throw error;
    }
  };

  // Toggle favorite status
  const toggleFavorite = async (dreamId) => {
    try {
      const updatedDreams = dreams.map(dream =>
        dream.id === dreamId
          ? { ...dream, isFavorite: !dream.isFavorite }
          : dream
      );
      setDreams(updatedDreams);
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
      return updatedDreams.find(d => d.id === dreamId)?.isFavorite;
    } catch (error) {
      // Throw error so UI can show toast
      throw new Error('Failed to update favorite');
    }
  };

  // Save re-interpreted dream as new entry
  const saveReinterpretedDream = async (originalDream, newInterpretation, persona) => {
    try {
      const newDream = {
        ...originalDream,
        id: 'DR-' + Date.now(),
        interpretation: newInterpretation.interpretation,
        symbols: newInterpretation.symbols,
        mood: newInterpretation.mood,
        persona: persona,
        originalDreamId: originalDream.id,
        reinterpretedFrom: originalDream.persona,
        date: new Date().toISOString(),
        month: new Date().toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' }),
        isFavorite: false,
      };

      const updatedDreams = [newDream, ...dreams];
      setDreams(updatedDreams);
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
      return newDream;
    } catch (error) {
      // Throw error so UI can show toast
      throw new Error('Failed to save reinterpreted dream');
    }
  };

  // Statistics calculations
  const getStatistics = () => {
    // Most common symbol
    const symbolCounts = {};
    dreams.forEach(dream => {
      if (dream.tags) {
        dream.tags.forEach(tag => {
          symbolCounts[tag] = (symbolCounts[tag] || 0) + 1;
        });
      }
    });
    const mostCommonSymbol = Object.keys(symbolCounts).length > 0
      ? Object.entries(symbolCounts).sort((a, b) => b[1] - a[1])[0][0]
      : null;

    // Average insight score
    const scoresSum = dreams.reduce((sum, dream) => sum + (dream.insightScore || 0), 0);
    const avgInsightScore = dreams.length > 0 ? Math.round(scoresSum / dreams.length) : 0;

    // Current streak (consecutive days with dreams)
    let currentStreak = 0;
    if (dreams.length > 0) {
      const sortedDreams = [...dreams].sort((a, b) => new Date(b.date) - new Date(a.date));
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let checkDate = new Date(today);
      for (let i = 0; i < sortedDreams.length; i++) {
        const dreamDate = new Date(sortedDreams[i].date || sortedDreams[i].month);
        dreamDate.setHours(0, 0, 0, 0);

        const daysDiff = Math.floor((checkDate - dreamDate) / (1000 * 60 * 60 * 24));

        if (daysDiff === 0 || daysDiff === 1) {
          currentStreak++;
          checkDate = dreamDate;
        } else {
          break;
        }
      }
    }

    // Monthly count
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyCount = dreams.filter(dream => {
      const dreamDate = new Date(dream.date || dream.month);
      return dreamDate.getMonth() === currentMonth && dreamDate.getFullYear() === currentYear;
    }).length;

    return {
      mostCommonSymbol,
      avgInsightScore,
      currentStreak,
      monthlyCount
    };
  };

  const value = {
    dreams,
    currentDream,
    setCurrentDream,
    saveDream,
    deleteDream,
    clearAllDreams,
    loadDreams,
    checkDailyLimit,
    recordInterpretation,
    isPremiumUser,
    isLoadingPremium,
    premiumExpiryDate,
    refreshPremiumStatus: loadPremiumStatus,
    toggleFavorite,
    saveReinterpretedDream,
    userProfile,
    updateUserProfile,
    getStatistics,
  };

  return (
    <DreamContext.Provider value={value}>
      {children}
    </DreamContext.Provider>
  );
};
