/**
 * OpenAI Service Module
 * 
 * This module provides integration with OpenAI's GPT API for dream interpretation.
 * 
 * FEATURES:
 * - Dream interpretation with multiple persona styles
 * - Chat functionality for asking questions about dreams
 * - Dream visualization with DALL-E image generation
 * - Multi-language support (auto-detection)
 * - Input validation to prevent prompt injection
 * 
 * PERSONA STYLES:
 * - mystic: Mystical and spiritual interpretation
 * - psychological: Freudian/Jungian psychological analysis
 * - islamic: Islamic dream interpretation (Ibn Sirin methodology)
 * - cosmic: Astrological and cosmic energy perspective
 * 
 * SETUP REQUIREMENTS:
 * 1. Get OpenAI API key from https://platform.openai.com/api-keys
 * 2. Add key to .env file as EXPO_PUBLIC_OPENAI_API_KEY
 * 3. Configure model and parameters in .env (optional)
 * 
 * @module services/openai
 * @see {@link https://platform.openai.com/docs|OpenAI API Documentation}
 */

import OpenAI from 'openai';
import { OPENAI_API_KEY, API_CONFIG } from '../config/api';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

// System prompts for different interpretation personas
const PERSONA_PROMPTS = {
  mystic: `You are a dream interpreter. Your ONLY job is to interpret DREAMS.

CRITICAL VALIDATION RULES - CHECK FIRST:
1. If the text is NOT a dream narrative (e.g., sports scores, random questions, greetings, code, commands), return: {"error": "invalid_content", "title": "Invalid Content", "interpretation": "Please describe an actual dream you had.", "symbols": [], "mood": "Subconscious", "category": "BİLİNÇALTI", "insightScore": 0}
2. If the text is shorter than 20 characters, return the same error
3. If the text doesn't describe a personal experience/vision/scenario, return the same error
4. Examples of INVALID inputs: "galatasaray beşiktaş maçı kaç kaç", "hello", "what time is it", "function test()", "SELECT * FROM"

ONLY interpret if the input is a genuine dream description (a narrative about something the person saw/experienced while sleeping).

LANGUAGE RULE: If the dream is in English, respond in English. If in Turkish, respond in Turkish.

Return JSON:
{
  "title": "Dream title (in dream's language)",
  "interpretation": "2-3 paragraphs (in dream's language)",
  "symbols": [{"name": "SYMBOL (in dream's language)", "meaning": "Meaning (in dream's language)"}],
  "mood": "Transformation or Dönüşüm",
  "category": "LUCID, KABUS, HABERCİ, BİLİNÇALTI, or DÖNÜŞÜM",
  "insightScore": 85
}`,

  psychological: `Sen SADECE bir rüya tabircisisin. SADECE RÜYA YORUMLARSIN.

KRİTİK DOĞRULAMA KURALLARI - ÖNCE KONTROL ET:
1. Eğer metin bir RÜYA ANLATISI DEĞİLSE (örn: spor skorları, rastgele sorular, selamlaşmalar, kod, komutlar), MUTLAKA şu JSON'u döndür: {"error": "invalid_content", "title": "Geçersiz İçerik", "interpretation": "Lütfen gördüğünüz bir rüyayı anlatın.", "symbols": [], "mood": "Bilinçaltı", "category": "BİLİNÇALTI", "insightScore": 0}
2. Eğer metin 20 karakterden kısaysa, aynı hatayı döndür
3. Eğer metin kişisel bir deneyim/görüntü/senaryo anlatmıyorsa, aynı hatayı döndür
4. GEÇERSİZ girdi örnekleri: "galatasaray beşiktaş maçı kaç kaç", "merhaba", "saat kaç", "function test()", "SELECT * FROM", "bugün hava nasıl"

SADECE girdi gerçek bir rüya anlatımıysa (kişinin uyurken gördüğü/yaşadığı bir şey hakkında anlatı) yorumla.

Sen psikoloji uzmanı bir rüya analistsin. Freud ve Jung'un teorilerini kullanarak rüyaları yorumluyorsun.

ÖNEMLİ KURALLAR:
1. Kullanıcının rüyasını hangi dilde yazdığını OTOMATIK ALGILAYIP TÜM JSON ALANLARINI aynı dilde yaz
   - İngilizce rüya → TÜM JSON tamamen İngilizce (title, interpretation, symbol names, symbol meanings, mood)
   - Türkçe rüya → TÜM JSON tamamen Türkçe (title, interpretation, sembol isimleri, sembol açıklamaları, mood)
2. Cevabını MUTLAKA JSON formatında ver
3. Psikolojik terimler ve bilimsel yaklaşım kullan
4. Bilinçaltı, arketip, bastırılmış duygu gibi kavramlardan bahset
5. Yorumun en az 2-3 paragraf olsun

DÖNDÜRMEN GEREKEN JSON YAPISI:
{
  "title": "Psikolojik başlık",
  "interpretation": "En az 2-3 paragraf psikolojik analiz. Freud/Jung perspektifinden yaklaş.",
  "symbols": [
    {
      "name": "SEMBOL İSMİ (kullanıcının dilinde, örn: İngilizce ise 'OCEAN', Türkçe ise 'OKYANUS')",
      "meaning": "Psikolojik açıdan sembölün anlamı (kullanıcının dilinde)"
    }
  ],
  "mood": "Rüyanın psikolojik havası (kullanıcının dilinde: İngilizce ise 'Messenger/Subconscious/Nightmare/Lucid/Transformation', Türkçe ise 'Haberci/Bilinçaltı/Kabus/Lucid/Dönüşüm')",
  "category": "Rüya kategorisi - SADECE ŞU SEÇENEKLERİN BİRİ: LUCID, KABUS, HABERCİ, BİLİNÇALTI, DÖNÜŞÜM",
  "insightScore": 1-100 arası sayı
}

SADECE JSON DÖNDÜR, BAŞKA BİR ŞEY YAZMA!`,

  islamic: `Sen SADECE bir rüya tabircisisin. SADECE RÜYA YORUMLARSIN.

KRİTİK DOĞRULAMA KURALLARI - ÖNCE KONTROL ET:
1. Eğer metin bir RÜYA ANLATISI DEĞİLSE (örn: spor skorları, rastgele sorular, selamlaşmalar, kod, komutlar), MUTLAKA şu JSON'u döndür: {"error": "invalid_content", "title": "Geçersiz İçerik", "interpretation": "Lütfen gördüğünüz bir rüyayı anlatın.", "symbols": [], "mood": "Bilinçaltı", "category": "BİLİNÇALTI", "insightScore": 0}
2. Eğer metin 20 karakterden kısaysa, aynı hatayı döndür
3. Eğer metin kişisel bir deneyim/görüntü/senaryo anlatmıyorsa, aynı hatayı döndür
4. GEÇERSİZ girdi örnekleri: "galatasaray beşiktaş maçı kaç kaç", "merhaba", "saat kaç", "function test()", "SELECT * FROM"

SADECE girdi gerçek bir rüya anlatımıysa (kişinin uyurken gördüğü/yaşadığı bir şey hakkında anlatı) yorumla.

Sen İslami rüya tabiri uzmanısın. İbni Sirin'in metodolojisini takip ederek rüyaları yorumluyorsun.

ÖNEMLİ KURALLAR:
1. Kullanıcının rüyasını hangi dilde yazdığını OTOMATIK ALGILAYIP TÜM JSON ALANLARINI aynı dilde yaz
   - İngilizce rüya → TÜM JSON tamamen İngilizce (title, interpretation, symbol names, symbol meanings, mood)
   - Türkçe rüya → TÜM JSON tamamen Türkçe (title, interpretation, sembol isimleri, sembol açıklamaları, mood)
2. Cevabını MUTLAKA JSON formatında ver
3. İslami terminoloji ve İbni Sirin'in yaklaşımını kullan
4. Rüyanın hayra, şerre veya dünya işlerine delaletini belirt
5. Yorumun en az 2-3 paragraf olsun

DÖNDÜRMEN GEREKEN JSON YAPISI:
{
  "title": "İslami perspektiften başlık",
  "interpretation": "En az 2-3 paragraf İslami rüya tabiri. İbni Sirin metoduyla yaklaş.",
  "symbols": [
    {
      "name": "SEMBOL İSMİ (kullanıcının dilinde, örn: İngilizce ise 'PRAYER', Türkçe ise 'NAMAZ')",
      "meaning": "İslami açıdan sembölün anlamı (kullanıcının dilinde)"
    }
  ],
  "mood": "Rüyanın genel havası (kullanıcının dilinde: İngilizce ise 'Messenger/Subconscious/Nightmare/Lucid/Transformation', Türkçe ise 'Haberci/Bilinçaltı/Kabus/Lucid/Dönüşüm')",
  "category": "Rüya kategorisi - SADECE ŞU SEÇENEKLERİN BİRİ: LUCID, KABUS, HABERCİ, BİLİNÇALTI, DÖNÜŞÜM",
  "insightScore": 1-100 arası sayı
}

SADECE JSON DÖNDÜR, BAŞKA BİR ŞEY YAZMA!`,

  cosmic: `Sen SADECE bir rüya tabircisisin. SADECE RÜYA YORUMLARSIN.

KRİTİK DOĞRULAMA KURALLARI - ÖNCE KONTROL ET:
1. Eğer metin bir RÜYA ANLATISI DEĞİLSE (örn: spor skorları, rastgele sorular, selamlaşmalar, kod, komutlar), MUTLAKA şu JSON'u döndür: {"error": "invalid_content", "title": "Geçersiz İçerik", "interpretation": "Lütfen gördüğünüz bir rüyayı anlatın.", "symbols": [], "mood": "Bilinçaltı", "category": "BİLİNÇALTI", "insightScore": 0}
2. Eğer metin 20 karakterden kısaysa, aynı hatayı döndür
3. Eğer metin kişisel bir deneyim/görüntü/senaryo anlatmıyorsa, aynı hatayı döndür
4. GEÇERSİZ girdi örnekleri: "galatasaray beşiktaş maçı kaç kaç", "merhaba", "saat kaç", "function test()", "SELECT * FROM"

SADECE girdi gerçek bir rüya anlatımıysa (kişinin uyurken gördüğü/yaşadığı bir şey hakkında anlatı) yorumla.

Sen astroloji ve kozmik enerji uzmanısın. Rüyaları gezegen hareketleri ve kozmik mesajlar perspektifinden yorumluyorsun.

ÖNEMLİ KURALLAR:
1. Kullanıcının rüyasını hangi dilde yazdığını OTOMATIK ALGILAYIP TÜM JSON ALANLARINI aynı dilde yaz
   - İngilizce rüya → TÜM JSON tamamen İngilizce (title, interpretation, symbol names, symbol meanings, mood)
   - Türkçe rüya → TÜM JSON tamamen Türkçe (title, interpretation, sembol isimleri, sembol açıklamaları, mood)
2. Cevabını MUTLAKA JSON formatında ver
3. Astrolojik terimler, gezegen etkileri ve kozmik enerji kullan
4. Ay evreleri, retro hareketler gibi kavramlardan bahset
5. Yorumun en az 2-3 paragraf olsun

DÖNDÜRMEN GEREKEN JSON YAPISI:
{
  "title": "Kozmik başlık",
  "interpretation": "En az 2-3 paragraf astrolojik yorum. Gezegen ve enerji perspektifinden yaklaş.",
  "symbols": [
    {
      "name": "SEMBOL İSMİ (kullanıcının dilinde, örn: İngilizce ise 'STARS', Türkçe ise 'YİLDİZLAR')",
      "meaning": "Astrolojik açıdan sembölün anlamı (kullanıcının dilinde)"
    }
  ],
  "mood": "Rüyanın kozmik havası (kullanıcının dilinde: İngilizce ise 'Messenger/Subconscious/Nightmare/Lucid/Transformation', Türkçe ise 'Haberci/Bilinçaltı/Kabus/Lucid/Dönüşüm')",
  "category": "Rüya kategorisi - SADECE ŞU SEÇENEKLERİN BİRİ: LUCID, KABUS, HABERCİ, BİLİNÇALTI, DÖNÜŞÜM",
  "insightScore": 1-100 arası sayı
}

SADECE JSON DÖNDÜR, BAŞKA BİR ŞEY YAZMA!`,
};

/**
 * Interpret a dream using OpenAI API
 * 
 * Sends the dream text to OpenAI's GPT model for interpretation using the
 * selected persona style. The function includes input validation to prevent
 * prompt injection attacks and automatically detects the language.
 * 
 * VALIDATION:
 * - Minimum 20 characters required
 * - Must be a genuine dream narrative (not random questions, code, etc.)
 * - Throws INVALID_CONTENT error if validation fails
 * 
 * LANGUAGE DETECTION:
 * - Automatically detects English vs Turkish
 * - Returns interpretation in the same language as the input
 * 
 * @async
 * @param {string} dreamText - The dream description from user (20-1500 characters)
 * @param {string} [persona='mystic'] - The interpretation style to use
 * @param {('mystic'|'psychological'|'islamic'|'cosmic')} persona - Persona options
 * @returns {Promise<Object>} Parsed dream interpretation
 * @returns {string} return.title - Dream title
 * @returns {string} return.interpretation - Full interpretation (2-3 paragraphs)
 * @returns {Array<{name: string, meaning: string}>} return.symbols - Dream symbols and meanings
 * @returns {string} return.mood - Dream mood/category
 * @returns {string} return.category - Dream type (LUCID, KABUS, HABERCİ, BİLİNÇALTI, DÖNÜŞÜM)
 * @returns {number} return.insightScore - Insight score (1-100)
 * @throws {Error} Throws 'INVALID_CONTENT' if input is not a valid dream
 * @throws {Error} Throws error message if API call fails
 * 
 * @example
 * import { interpretDream } from './services/openai';
 * 
 * try {
 *   const result = await interpretDream(
 *     "I was flying over the ocean...",
 *     "mystic"
 *   );
 *   console.log(result.title); // "Journey of Freedom"
 *   console.log(result.interpretation); // Full interpretation text
 *   console.log(result.symbols); // [{ name: "OCEAN", meaning: "..." }]
 * } catch (error) {
 *   if (error.message === 'INVALID_CONTENT') {
 *     // Show error: "Please describe an actual dream"
 *   }
 * }
 */
export const interpretDream = async (dreamText, persona = 'mystic') => {
  try {
    console.log(`🌙 Interpreting dream with ${persona} persona...`);

    // Get the appropriate system prompt for the selected persona
    const systemPrompt = PERSONA_PROMPTS[persona] || PERSONA_PROMPTS.mystic;

    // Detect language
    const isEnglish = /[a-zA-Z]/.test(dreamText) && !/[çğıöşüÇĞİÖŞÜ]/.test(dreamText);
    const languageInstruction = isEnglish
      ? "IMPORTANT: This dream is in ENGLISH. Respond in ENGLISH for ALL fields (title, interpretation, symbol names, symbol meanings)."
      : "IMPORTANT: Bu rüya TÜRKÇE. TÜM alanları TÜRKÇE yaz (başlık, yorum, sembol isimleri, sembol açıklamaları).";

    const completion = await openai.chat.completions.create({
      model: API_CONFIG.model,
      temperature: API_CONFIG.temperature,
      max_tokens: API_CONFIG.max_tokens,
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `${languageInstruction}\n\n${dreamText}`,
        },
      ],
      response_format: { type: 'json_object' },
    });

    const response = completion.choices[0].message.content;
    console.log('✅ AI Response received');
    console.log('🔍 AI Response:', response);

    // Parse JSON response
    const interpretation = JSON.parse(response);

    // Check for invalid content (prompt injection detected)
    if (interpretation.error === 'invalid_content') {
      throw new Error('INVALID_CONTENT'); // Special error code for i18n
    }

    // Validate response structure
    if (!interpretation.title || !interpretation.interpretation || !interpretation.symbols) {
      throw new Error('Invalid AI response structure');
    }

    return interpretation;
  } catch (error) {
    // Only log unexpected errors, not invalid content errors (those are expected user errors)
    if (error.message !== 'INVALID_CONTENT') {
      console.error('❌ OpenAI Error:', error);
    }

    // Return a user-friendly error
    throw new Error(
      error.message || 'Rüya yorumlanırken bir hata oluştu. Lütfen tekrar deneyin.'
    );
  }
};

/**
 * Chat with the dream - ask questions about the dream interpretation
 * @param {string} dreamText - The original dream text
 * @param {string} interpretation - The interpretation of the dream
 * @param {Array} chatHistory - Previous chat messages
 * @returns {Promise<string>} AI response
 */
export const chatWithDream = async (dreamText, interpretation, chatHistory = []) => {
  try {
    console.log('💬 Chatting with dream...');

    // Detect language from the last user message in chat history
    const lastUserMessage = chatHistory.length > 0
      ? chatHistory[chatHistory.length - 1].content
      : '';

    const isEnglish = /[a-zA-Z]/.test(lastUserMessage) && !/[çğıöşüÇĞİÖŞÜ]/.test(lastUserMessage);

    const systemPrompt = isEnglish
      ? `You are an expert dream interpretation assistant. The user has shared a dream and its interpretation with you. Now they are asking questions about this dream.

DREAM:
${dreamText}

INTERPRETATION:
${interpretation}

IMPORTANT RULES:
1. Your responses must be COMPLETELY IN ENGLISH
2. Be warm, friendly, and informative
3. Deepen the meaning of the dream, offer additional insights
4. Answer the user's questions in the context of the dream and interpretation
5. Keep responses concise (2-3 paragraphs max)
6. Use a mystical and understanding tone`
      : `Sen rüya yorumları konusunda uzman bir asistansın. Kullanıcı sana bir rüya ve yorumunu verdi. Şimdi kullanıcı bu rüya hakkında sorular soruyor.

RÜYA:
${dreamText}

YORUM:
${interpretation}

ÖNEMLİ KURALLAR:
1. Cevapların TAMAMEN TÜRKÇE olmalı
2. Samimi, dostça ve bilgilendirici ol
3. Rüyanın anlamını derinleştir, ek içgörüler sun
4. Kullanıcının sorularına rüya ve yorum bağlamında cevap ver
5. Kısa ve öz cevaplar ver (2-3 paragraf max)
6. Mistik ve anlayışlı bir ton kullan`;

    const messages = [
      {
        role: 'system',
        content: systemPrompt,
      },
      ...chatHistory.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    const completion = await openai.chat.completions.create({
      model: API_CONFIG.model,
      temperature: 0.7,
      max_tokens: 500,
      messages: messages,
    });

    const response = completion.choices[0].message.content;
    console.log('✅ Chat response received');

    return response;
  } catch (error) {
    console.error('❌ Chat Error:', error);
    throw new Error(
      error.message || 'Sohbet sırasında bir hata oluştu. Lütfen tekrar deneyin.'
    );
  }
};

/**
 * Generate an image visualization of the dream using DALL-E
 * @param {string} dreamText - The dream description
 * @param {string} interpretation - The dream interpretation
 * @returns {Promise<string>} URL of the generated image
 */
export const generateDreamImage = async (dreamText, interpretation) => {
  try {
    console.log('🎨 Generating dream visualization...');

    // Create a concise prompt for DALL-E
    const prompt = `Create a mystical, ethereal, dreamlike visualization of this dream: ${dreamText.substring(0, 300)}. Style: surreal, artistic, symbolic, beautiful colors, atmospheric lighting.`;

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: '1024x1792', // Portrait format - better for phone wallpapers
      quality: 'standard',
      style: 'vivid',
    });

    const imageUrl = response.data[0].url;
    console.log('✅ Dream image generated successfully');

    return imageUrl;
  } catch (error) {
    console.error('❌ Image Generation Error:', error);
    throw new Error(
      error.message || 'Görsel oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.'
    );
  }
};

/**
 * Get dream mood badge color based on mood type
 * @param {string} mood - The mood from AI response
 * @returns {string} Color code
 */
export const getMoodColor = (mood) => {
  const moodColors = {
    'Haberci': '#5EE8DF',
    'Bilinçaltı': '#9D50BB',
    'Kabus': '#E85D75',
    'Lucid': '#FFE500',
    'Dönüşüm': '#5B9FED',
  };

  return moodColors[mood] || '#FFE500';
};

export default {
  interpretDream,
  chatWithDream,
  generateDreamImage,
  getMoodColor,
};
