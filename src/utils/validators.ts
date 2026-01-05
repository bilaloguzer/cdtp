/**
 * @file validators.ts
 * @description Doğrulama fonksiyonları
 * @author Health Wearable Team
 */

export const isValidPhoneNumber = (phone: string): boolean => {
  // Basit telefon numarası doğrulama (Türkiye formatı veya genel)
  const phoneRegex = /^[0-9+]{10,13}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const isValidName = (name: string): boolean => {
  return name.trim().length >= 2;
};


