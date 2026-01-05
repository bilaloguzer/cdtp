/**
 * @file dateFormatter.ts
 * @description Tarih ve saat formatlama yardımcı fonksiyonları
 * @author Health Wearable Team
 */

import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

export const formatTime = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'HH:mm');
  } catch (error) {
    return '';
  }
};

export const formatDate = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'dd MMMM yyyy', { locale: tr });
  } catch (error) {
    return '';
  }
};

export const formatDateTime = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'dd MMM HH:mm', { locale: tr });
  } catch (error) {
    return '';
  }
};


