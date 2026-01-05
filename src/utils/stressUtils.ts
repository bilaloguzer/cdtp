/**
 * @file stressUtils.ts
 * @description Logic to estimate stress level from heart rate
 */

export type StressLevel = 'Low' | 'Moderate' | 'High';

export const calculateStressLevel = (currentHR: number, maxHR: number): StressLevel => {
    // Very simplified logic:
    // Low: < 50% of Max
    // Moderate: 50-75% of Max
    // High: > 75% of Max
    // A real implementation would use HRV (Heart Rate Variability)
    
    if (currentHR === 0) return 'Low';

    const percentage = currentHR / maxHR;

    if (percentage < 0.6) return 'Low';
    if (percentage < 0.8) return 'Moderate';
    return 'High';
};


