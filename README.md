# Health Wearable App

ESP32 tabanlı akıllı bileklik için React Native mobil uygulaması.

## 🚀 Özellikler

- **BLE Bağlantısı:** ESP32 cihazı ile otomatik eşleşme ve veri alışverişi.
- **Kalp Atışı Takibi:** Gerçek zamanlı kalp atışı izleme ve geçmiş grafikleri.
- **Düşme Algılama:** Düşme durumunda otomatik uyarı ve SMS gönderimi.
- **Aktivite Takibi:** Adım sayısı ve hareketsizlik takibi.
- **Acil Durum:** Acil durum kişisine tek tuşla veya otomatik SMS.
- **Ayarlar:** Kişiselleştirilebilir eşik değerleri ve bildirim ayarları.

## 🛠️ Kurulum

1. Projeyi klonlayın:
   ```bash
   git clone <repo-url>
   cd HealthWearableApp
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. iOS için Pod'ları yükleyin (Mac only):
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. Uygulamayı çalıştırın:
   ```bash
   # Android
   npx react-native run-android

   # iOS
   npx react-native run-ios
   ```

## 📱 Android İzinleri

Uygulama aşağıdaki izinleri kullanır:
- Bluetooth (Scan, Connect)
- Konum (BLE tarama için gerekli)
- SMS Gönderme
- Bildirimler

## 🔧 ESP32 Konfigürasyonu

Bileklik cihazının aşağıdaki UUID'lere sahip olması gerekir:

- **Service UUID:** `4fafc201-1fb5-459e-8fcc-c5c9c331914b`
- **Heart Rate Char:** `beb5483e-36e1-4688-b7f5-ea07361b26a8`
- **Fall Detection Char:** `beb5483e-36e1-4688-b7f5-ea07361b26a9`
- **Activity Char:** `beb5483e-36e1-4688-b7f5-ea07361b26aa`
- **Settings Char:** `beb5483e-36e1-4688-b7f5-ea07361b26ab`

## 📸 Ekran Görüntüleri

| Ana Ekran | Geçmiş | Ayarlar |
|-----------|--------|---------|
| ![Home](docs/home.png) | ![History](docs/history.png) | ![Settings](docs/settings.png) |

## 👨‍💻 Geliştirici

Health Wearable Team
