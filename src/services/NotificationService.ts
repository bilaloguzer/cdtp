/**
 * @file NotificationService.ts
 * @description Bildirim yönetim servisi
 * @author Health Wearable Team
 */

import { Platform } from 'react-native';

// NOTE: react-native-push-notification requires native module linking (pod install).
// Since the environment is currently having issues with native linking, we are using a 
// specific implementation that avoids crashing the app.
// import PushNotification from 'react-native-push-notification'; 

class NotificationService {
  constructor() {
    this.configure();
  }

  configure() {
    console.log('NotificationService configured (Safe Mode)');
    // PushNotification configuration removed to prevent crash
  }

  showNotification(title: string, message: string) {
    console.log(`[NOTIFICATION] ${title}: ${message}`);
  }

  showHealthAlert(title: string, message: string) {
    console.log(`[HEALTH ALERT] ${title}: ${message}`);
    // Native alert fallback for Safe Mode
    const { Alert } = require('react-native');
    Alert.alert(title, message);
  }

  showHeartRateAlert(heartRate: number, status: 'high' | 'low') {
    const title = 'Kritik Kalp Atışı!';
    const message = `Kalp atışınız ${status === 'high' ? 'çok yüksek' : 'çok düşük'}: ${heartRate} BPM`;
    this.showHealthAlert(title, message);
  }

  showFallAlert() {
    this.showHealthAlert('Düşme Algılandı!', 'Acil durum prosedürü başlatılıyor. İyi misiniz?');
  }

  showInactivityAlert(minutes: number) {
    this.showNotification('Hareketsizlik Uyarısı', `${minutes} dakikadır hareketsizsiniz. Biraz yürüyüş yapın!`);
  }

  cancelAllNotifications() {
    console.log('Cancelling all notifications');
  }
}

export const notificationService = new NotificationService();
