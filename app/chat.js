import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Send } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDreams } from '../contexts/DreamContext';
import { chatWithDream } from '../services/openai';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';
import { useToast } from '../contexts/ToastContext';
import { t } from '../utils/i18n';

export default function ChatScreen() {
  const router = useRouter();
  const { currentDream, saveDream, isPremiumUser } = useDreams();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef(null);
  const toast = useToast();

  // Load chat history from dream
  useEffect(() => {
    if (!currentDream) {
      // No dream selected, go back
      router.back();
      return;
    }

    // Check premium status
    if (!isPremiumUser) {
      router.replace('/premium');
      return;
    }

    if (currentDream?.chatHistory) {
      setMessages(currentDream.chatHistory);
    }
  }, [isPremiumUser]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    // Double check premium status
    if (!isPremiumUser) {
      router.replace('/premium');
      return;
    }

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Get AI response
      const aiResponse = await chatWithDream(
        currentDream.text,
        currentDream.interpretation.content,
        [...messages, userMessage]
      );

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = [...messages, userMessage, assistantMessage];
      setMessages(updatedMessages);

      // Save chat history to dream
      const updatedDream = {
        ...currentDream,
        chatHistory: updatedMessages,
      };
      await saveDream(updatedDream);

      // Scroll to bottom
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      toast.show({
        type: 'error',
        title: t('error') || 'Error',
        message: t('chatError') || 'Failed to get response. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Return null while redirecting
  if (!currentDream) {
    return null;
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={GRADIENTS.background} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityLabel={t('goBack')}
              accessibilityRole="button"
            >
              <ArrowLeft size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>{t('chatWithDream')}</Text>
              <Text style={styles.headerSubtitle} numberOfLines={1}>
                {currentDream?.interpretation?.title || t('dream')}
              </Text>
            </View>
          </View>

          {/* Dream Quote */}
          <View style={styles.dreamQuoteContainer}>
            <Text style={styles.dreamQuoteLabel}>{t('yourDream')}</Text>
            <ScrollView
              style={styles.dreamQuoteScroll}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.dreamQuoteText}>"{currentDream?.text}"</Text>
            </ScrollView>
          </View>

          {/* Dream Interpretation Section */}
          <View style={[styles.interpretationCard, SHADOWS.card]}>
            <LinearGradient
              colors={['rgba(41, 50, 85, 0.5)', 'rgba(26, 35, 70, 0.7)']}
              style={styles.interpretationGradient}
            >
              <ScrollView
                style={styles.interpretationScroll}
                showsVerticalScrollIndicator={false}
              >
                <Text style={styles.interpretationLabel}>{t('dreamInterpretationLabel')}</Text>
                <Text style={styles.interpretationTitle}>
                  {currentDream?.interpretation?.title}
                </Text>
                <Text style={styles.interpretationText}>
                  {currentDream?.interpretation?.content}
                </Text>
              </ScrollView>
            </LinearGradient>
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.chatContainer}
            keyboardVerticalOffset={90}
          >
            {/* Chat Section Label */}
            <View style={styles.chatLabelContainer}>
              <Text style={styles.chatLabel}>{t('chatLabel')}</Text>
            </View>

            {/* Messages */}
            <ScrollView
              ref={scrollViewRef}
              style={styles.messagesContainer}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
            >
              {messages.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>
                    {t('askAboutDream')}
                  </Text>
                </View>
              ) : (
                messages.map((message) => (
                  <View
                    key={message.id}
                    style={[
                      styles.messageBubble,
                      message.role === 'user'
                        ? styles.userBubble
                        : styles.assistantBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        message.role === 'user'
                          ? styles.userText
                          : styles.assistantText,
                      ]}
                    >
                      {message.content}
                    </Text>
                  </View>
                ))
              )}
              {isLoading && (
                <View style={[styles.messageBubble, styles.assistantBubble]}>
                  <ActivityIndicator size="small" color={COLORS.text.secondary} />
                </View>
              )}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder={t('askSomethingAboutDream')}
                placeholderTextColor={COLORS.text.tertiary}
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
                editable={!isLoading}
                accessibilityLabel={t('chatInput')}
                accessibilityHint={t('typeYourQuestion')}
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  (!inputText.trim() || isLoading) && styles.sendButtonDisabled,
                ]}
                onPress={handleSend}
                disabled={!inputText.trim() || isLoading}
                accessibilityLabel={t('sendMessage')}
                accessibilityRole="button"
                accessibilityState={{ disabled: !inputText.trim() || isLoading }}
              >
                <Send size={20} color={COLORS.text.button} />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.tertiary,
    marginTop: 2,
  },

  // Dream Quote
  dreamQuoteContainer: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    maxHeight: 100,
  },
  dreamQuoteLabel: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.tertiary,
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  dreamQuoteScroll: {
    maxHeight: 60,
  },
  dreamQuoteText: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.secondary,
    fontStyle: 'italic',
    lineHeight: TYPOGRAPHY.sizes.small * 1.4,
  },

  // Interpretation Card
  interpretationCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    maxHeight: 150,
  },
  interpretationGradient: {
    padding: SPACING.md,
    flex: 1,
  },
  interpretationScroll: {
    flex: 1,
  },
  interpretationLabel: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.accent.gold,
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  interpretationTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  interpretationText: {
    fontSize: TYPOGRAPHY.sizes.small,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.sizes.small * 1.4,
  },

  // Chat
  chatContainer: {
    flex: 1,
  },
  chatLabelContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  chatLabel: {
    fontSize: TYPOGRAPHY.sizes.tiny,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.tertiary,
    letterSpacing: 1,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  messagesContent: {
    paddingBottom: SPACING.md,
    gap: SPACING.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.tertiary,
    textAlign: 'center',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.accent.gold,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  messageText: {
    fontSize: TYPOGRAPHY.sizes.body,
    lineHeight: TYPOGRAPHY.sizes.body * 1.4,
  },
  userText: {
    color: COLORS.text.button,
  },
  assistantText: {
    color: COLORS.text.primary,
  },

  // Input
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
    gap: SPACING.sm,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.primary,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.accent.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.text.tertiary,
    opacity: 0.5,
  },
});
