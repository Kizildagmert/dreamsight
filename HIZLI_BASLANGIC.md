# 🚀 DreamSight - Hızlı Başlangıç Rehberi

> **Acemi geliştiriciler için adım adım kurulum kılavuzu**

## 📋 İhtiyacınız Olanlar

Başlamadan önce bilgisayarınızda bunların kurulu olması gerekiyor:

1. **Node.js** (v18 veya üzeri)
   - İndirin: https://nodejs.org/
   - Kurulumu kontrol edin: Terminal'de `node --version` yazın

2. **Expo Go** uygulaması (telefonunuzda)
   - iOS: App Store'dan indirin
   - Android: Play Store'dan indirin

## ⚡ 5 Dakikada Kurulum

### Adım 1: Dosyaları Açın
```bash
# Proje klasörüne gidin
cd DreamSight
```

### Adım 2: Bağımlılıkları Kurun
```bash
npm install
```
⏱️ Bu işlem 2-3 dakika sürebilir. Bekleyin...

### Adım 3: API Anahtarlarınızı Ekleyin

1. `.env.example` dosyasını kopyalayın ve `.env` olarak kaydedin
2. `.env` dosyasını bir metin editörü ile açın
3. Aşağıdaki anahtarları doldurun:

```env
# OpenAI API Anahtarı (ZORUNLU)
EXPO_PUBLIC_OPENAI_API_KEY=buraya-openai-anahtarinizi-yapistiriniz

# RevenueCat API Anahtarları (Premium özellikler için)
EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=buraya-ios-anahtarinizi-yapistiriniz
EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=buraya-android-anahtarinizi-yapistiriniz
```

#### 🔑 OpenAI API Anahtarı Nasıl Alınır?

1. https://platform.openai.com/ adresine gidin
2. Hesap oluşturun (ücretsiz)
3. Sağ üstten **API keys** seçeneğine tıklayın
4. **Create new secret key** butonuna tıklayın
5. Anahtarı kopyalayın ve `.env` dosyasına yapıştırın
6. **ÖNEMLİ**: Kredi kartı eklemeniz gerekiyor (ama hemen ücret alınmaz)

**Maliyet**: Her rüya yorumu ~$0.01-0.03 (çok ucuz!)

#### 💳 RevenueCat Anahtarları (İsteğe Bağlı)

Premium özellikleri test etmek istemiyorsanız, bu anahtarları boş bırakabilirsiniz.

Eklemek isterseniz:
1. https://app.revenuecat.com/ adresine gidin
2. Ücretsiz hesap oluşturun
3. Yeni proje oluşturun
4. API anahtarlarını kopyalayın

### Adım 4: Uygulamayı Başlatın

```bash
npm start
```

Ekranda bir QR kod göreceksiniz! 📱

### Adım 5: Telefonunuzda Açın

1. **iOS**: Kamera uygulamasıyla QR kodu tarayın
2. **Android**: Expo Go uygulamasını açın ve QR kodu tarayın

🎉 **Tebrikler!** Uygulama telefonunuzda açıldı!

## 🎨 Özelleştirme (İsteğe Bağlı)

### Uygulama Adını Değiştirin

`app.json` dosyasını açın:
```json
{
  "expo": {
    "name": "BenimUygulamam",  // ← Buraya kendi adınızı yazın
    "slug": "benimuygulamam"    // ← Küçük harf, boşluksuz
  }
}
```

### Renkleri Değiştirin

`constants/theme.js` dosyasını açın:
```javascript
export const COLORS = {
  accent: {
    gold: '#YOUR_COLOR_HERE',  // ← Buraya istediğiniz renk kodunu yazın
  }
};
```

### Yeni Dil Ekleyin

`utils/i18n.js` dosyasını açın ve yeni çeviriler ekleyin.

## 🐛 Sorun mu Yaşıyorsunuz?

### "Missing API Key" Hatası
- `.env` dosyasının proje klasöründe olduğundan emin olun
- API anahtarının doğru kopyalandığından emin olun
- Uygulamayı yeniden başlatın: `npm start`

### QR Kod Çalışmıyor
- Telefon ve bilgisayar aynı WiFi ağında olmalı
- Expo Go uygulamasının güncel olduğundan emin olun

### "npm install" Hatası
- Node.js'in kurulu olduğundan emin olun: `node --version`
- Proje klasöründe olduğunuzdan emin olun
- `node_modules` klasörünü silin ve tekrar deneyin:
  ```bash
  rm -rf node_modules
  npm install
  ```

### Uygulama Yavaş Çalışıyor
- Geliştirme modunda normaldir
- Gerçek cihazda test edin (simülatör yerine)

## 📱 Gerçek Cihazda Test

### iOS (Sadece Mac)
```bash
npx expo run:ios
```

### Android
```bash
npx expo run:android
```

## 🚀 Mağazaya Yükleme

Uygulamanızı App Store veya Play Store'a yüklemek için:

1. **EAS Build** kullanın (Expo'nun build servisi)
2. Detaylı rehber: `SETUP_GUIDE.md` dosyasına bakın

## 📚 Daha Fazla Bilgi

- **Detaylı Kurulum**: `SETUP_GUIDE.md`
- **Teknik Mimari**: `ARCHITECTURE.md`
- **Özelleştirme**: `CONTRIBUTING.md`
- **Ana Dokümantasyon**: `README.md`

## 💡 İpuçları

1. **Geliştirme sırasında**: `npm start` ile çalıştırın
2. **Değişiklik yaptığınızda**: Uygulama otomatik yenilenir
3. **Hata ayıklama**: Terminal'deki hata mesajlarını okuyun
4. **Test etme**: Önce Expo Go ile test edin, sonra gerçek build alın

## 🎯 Hızlı Kontrol Listesi

- [ ] Node.js kuruldu
- [ ] `npm install` çalıştırıldı
- [ ] `.env` dosyası oluşturuldu
- [ ] OpenAI API anahtarı eklendi
- [ ] `npm start` çalıştırıldı
- [ ] QR kod tarandı
- [ ] Uygulama telefonda açıldı

## ❓ Yardım

Sorun yaşıyorsanız:
1. Önce yukarıdaki "Sorun mu Yaşıyorsunuz?" bölümüne bakın
2. `SETUP_GUIDE.md` dosyasındaki troubleshooting bölümünü okuyun
3. Terminal'deki hata mesajlarını kontrol edin

---

**Başarılar! 🎉**

*Not: Bu uygulama React Native ve Expo ile yapılmıştır. Hem iOS hem de Android'de çalışır.*
