/**
 * @file translations.ts
 * @description Language definitions for the application
 */

export type Language = 'en' | 'tr';

export const translations = {
  en: {
    // Navigation
    nav: {
      dashboard: 'Dashboard',
      history: 'History',
      settings: 'Settings',
      connectDevice: 'Connect Device',
      emergencyContact: 'Emergency Contact',
      back: 'Back',
    },
    // Dashboard (Home)
    home: {
      pageTitle: 'Health Dashboard',
      connectedTo: 'Connected to {{name}}',
      noDevice: 'No device connected',
      connect: 'Connect',
      vitals: 'Vitals',
      heartRate: 'HEART RATE',
      justNow: 'Just now',
      bpm: 'BPM',
      high: 'High',
      low: 'Low',
      normal: 'Normal',
      dailyActivity: 'Daily Activity',
      steps: 'Steps',
      inactive: 'Inactive',
      stressLevel: 'Stress Level',
      stress: {
        low: 'Low',
        moderate: 'Moderate',
        high: 'High',
      },
      actions: 'Actions',
      sosEmergency: '🚨 SOS Emergency',
      emergencyConfirmTitle: 'Emergency',
      emergencyConfirmMsg: 'Send emergency message?',
      cancel: 'Cancel',
      send: 'SEND',
      emergencySuccessTitle: 'Success',
      emergencySuccessMsg: 'Emergency message sent.',
      emergencyErrorTitle: 'Error',
      emergencyErrorMsg: 'Failed to send message.',
      emergencyNoContact: 'No emergency contact set. Please add one in settings.',
    },
    // History
    history: {
      pageTitle: 'History',
      last24h: 'Last 24h',
      sevenDays: '7 Days',
      thirtyDays: '30 Days',
      recentMeasurements: 'RECENT MEASUREMENTS',
      noData: 'No data found',
      chartNoData: 'No data for chart',
      heartRateTrend: 'Heart Rate Trend',
      export: 'Export CSV',
    },
    // Scan
    scan: {
      pageTitle: 'Connect Device',
      subtitle: 'Select a device from the list below',
      connecting: 'Connecting...',
      scanAgain: 'Scan Again',
      rescan: 'Rescan',
      noDevices: 'No devices found',
      unnamedDevice: 'Unnamed Device',
    },
    // Settings
    settings: {
      pageTitle: 'Settings',
      healthThresholds: 'Health Thresholds',
      minHeartRate: 'Min Heart Rate',
      maxHeartRate: 'Max Heart Rate',
      notifications: 'Notifications',
      enableNotifications: 'Enable Notifications',
      sound: 'Sound',
      vibration: 'Vibration',
      emergency: 'Emergency',
      emergencyContact: 'Emergency Contact',
      notSet: 'Not set',
      edit: 'Edit',
      add: 'Add',
      nightMode: 'Night Mode',
      enableNightMode: 'Enable Night Mode',
      nightModeHint: 'Notifications are silenced during night mode ({{start}} - {{end}}).',
      language: 'Language',
      selectLanguage: 'Select Language',
      appVersion: 'App Version: 1.0.0',
    },
    // Emergency Contact
    emergencyContact: {
      pageTitle: 'Emergency Contact',
      description: 'In case of emergency (fall, abnormal heart rate), an SMS will be sent to this contact automatically.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Ex: John Doe',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'Ex: 05551234567',
      save: 'Save',
      errorTitle: 'Error',
      invalidName: 'Please enter a valid name.',
      invalidPhone: 'Please enter a valid phone number.',
      successTitle: 'Success',
      successMsg: 'Emergency contact saved.',
      ok: 'OK',
    },
    // Device Card
    device: {
      rssi: 'RSSI',
    },
    // Common
    common: {
      loading: 'Loading...',
    }
  },
  tr: {
    // Navigation
    nav: {
      dashboard: 'Panel',
      history: 'Geçmiş',
      settings: 'Ayarlar',
      connectDevice: 'Cihaz Bağla',
      emergencyContact: 'Acil Kişi',
      back: 'Geri',
    },
    // Dashboard (Home)
    home: {
      pageTitle: 'Sağlık Paneli',
      connectedTo: '{{name}} cihazına bağlı',
      noDevice: 'Cihaz bağlı değil',
      connect: 'Bağlan',
      vitals: 'Değerler',
      heartRate: 'KALP ATIŞI',
      justNow: 'Şimdi',
      bpm: 'BPM',
      high: 'Yüksek',
      low: 'Düşük',
      normal: 'Normal',
      dailyActivity: 'Günlük Aktivite',
      steps: 'Adım',
      inactive: 'Hareketsiz',
      stressLevel: 'Stres Seviyesi',
      stress: {
        low: 'Düşük',
        moderate: 'Orta',
        high: 'Yüksek',
      },
      actions: 'İşlemler',
      sosEmergency: '🚨 SOS Acil Durum',
      emergencyConfirmTitle: 'Acil Durum',
      emergencyConfirmMsg: 'Acil durum mesajı gönderilsin mi?',
      cancel: 'İptal',
      send: 'GÖNDER',
      emergencySuccessTitle: 'Başarılı',
      emergencySuccessMsg: 'Acil durum mesajı gönderildi.',
      emergencyErrorTitle: 'Hata',
      emergencyErrorMsg: 'Mesaj gönderilemedi.',
      emergencyNoContact: 'Acil durum kişisi ayarlanmamış. Lütfen ayarlardan ekleyin.',
    },
    // History
    history: {
      pageTitle: 'Geçmiş',
      last24h: 'Son 24s',
      sevenDays: '7 Gün',
      thirtyDays: '30 Gün',
      recentMeasurements: 'SON ÖLÇÜMLER',
      noData: 'Veri bulunamadı',
      chartNoData: 'Grafik için veri yok',
      heartRateTrend: 'Kalp Atışı Trendi',
      export: 'CSV İndir',
    },
    // Scan
    scan: {
      pageTitle: 'Cihaz Bağla',
      subtitle: 'Aşağıdaki listeden bir cihaz seçin',
      connecting: 'Bağlanıyor...',
      scanAgain: 'Tekrar Tara',
      rescan: 'Yeniden Tara',
      noDevices: 'Cihaz bulunamadı',
      unnamedDevice: 'İsimsiz Cihaz',
    },
    // Settings
    settings: {
      pageTitle: 'Ayarlar',
      healthThresholds: 'Sağlık Eşikleri',
      minHeartRate: 'Min Kalp Atışı',
      maxHeartRate: 'Max Kalp Atışı',
      notifications: 'Bildirimler',
      enableNotifications: 'Bildirimleri Aç',
      sound: 'Ses',
      vibration: 'Titreşim',
      emergency: 'Acil Durum',
      emergencyContact: 'Acil Durum Kişisi',
      notSet: 'Ayarlanmadı',
      edit: 'Düzenle',
      add: 'Ekle',
      nightMode: 'Gece Modu',
      enableNightMode: 'Gece Modunu Aç',
      nightModeHint: 'Gece modunda ({{start}} - {{end}}) bildirimler sessize alınır.',
      language: 'Dil',
      selectLanguage: 'Dil Seçin',
      appVersion: 'Uygulama Sürümü: 1.0.0',
    },
    // Emergency Contact
    emergencyContact: {
      pageTitle: 'Acil Durum Kişisi',
      description: 'Acil durumlarda (düşme, anormal kalp atışı) otomatik olarak bu kişiye SMS gönderilecektir.',
      nameLabel: 'İsim Soyisim',
      namePlaceholder: 'Örn: Ahmet Yılmaz',
      phoneLabel: 'Telefon Numarası',
      phonePlaceholder: 'Örn: 05551234567',
      save: 'Kaydet',
      errorTitle: 'Hata',
      invalidName: 'Lütfen geçerli bir isim giriniz.',
      invalidPhone: 'Lütfen geçerli bir telefon numarası giriniz.',
      successTitle: 'Başarılı',
      successMsg: 'Acil durum kişisi kaydedildi.',
      ok: 'Tamam',
    },
    // Device Card
    device: {
      rssi: 'Sinyal',
    },
    // Common
    common: {
      loading: 'Yükleniyor...',
    }
  }
};
