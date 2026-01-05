/**
 * @file SMSService.ts
 * @description SMS gönderme servisi
 * @author Health Wearable Team
 */

import Sms from 'react-native-sms';
import { PermissionsAndroid, Platform } from 'react-native';

class SMSService {
  async requestPermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.SEND_SMS,
        {
          title: 'SMS Gönderme İzni',
          message: 'Acil durumlarda SMS gönderebilmek için bu izne ihtiyacımız var.',
          buttonNeutral: 'Daha Sonra Sor',
          buttonNegative: 'İptal',
          buttonPositive: 'Tamam',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true; // iOS handles permissions differently via capabilities but react-native-sms triggers modal
  }

  async sendSMS(phoneNumber: string, message: string): Promise<boolean> {
    return new Promise((resolve) => {
      Sms.send(
        {
          body: message,
          recipients: [phoneNumber],
          successTypes: ['sent', 'queued'] as any,
          allowAndroidSendWithoutReadPermission: true,
        },
        (completed, cancelled, error) => {
          if (completed) {
            console.log('SMS Sent');
            resolve(true);
          } else {
            console.log('SMS Failed/Cancelled');
            resolve(false);
          }
        },
      );
    });
  }

  async sendEmergencySMS(phoneNumber: string, customMessage?: string): Promise<boolean> {
    const message = customMessage || 'ACİL DURUM: Düşme algılandı veya acil butonuna basıldı! Lütfen kontrol edin.';
    return this.sendSMS(phoneNumber, message);
  }

  async sendFallDetectionSMS(phoneNumber: string): Promise<boolean> {
    return this.sendEmergencySMS(phoneNumber, 'DİKKAT: Akıllı bileklik düşme algıladı! Kullanıcıya ulaşılamıyor olabilir.');
  }

  async sendAbnormalHeartRateSMS(phoneNumber: string, heartRate: number, status: 'high' | 'low'): Promise<boolean> {
    const msg = `SAĞLIK UYARISI: Anormal kalp atışı tespit edildi (${heartRate} BPM - ${status}).`;
    return this.sendSMS(phoneNumber, msg);
  }
}

export const smsService = new SMSService();

