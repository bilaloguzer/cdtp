/**
 * @file HeartRateChart.tsx
 * @description Kalp atışı grafiği
 * @author Health Wearable Team
 */

import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useLanguage } from '../../hooks/useLanguage';
import { useTheme } from '../../hooks/useTheme';
import { AggregatedData } from '../../utils/dataUtils';

interface HeartRateChartProps {
  data: AggregatedData[];
}

export const HeartRateChart: React.FC<HeartRateChartProps> = ({ data }) => {
  const { t } = useLanguage();
  const { colors } = useTheme();

  if (!data || data.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.textLight }]}>{t('history.chartNoData')}</Text>
        </View>
      </View>
    );
  }

  // ChartKit handles labels simply. 
  // We can pass the data directly.
  
  const labels = data.map(d => d.label);
  const values = data.map(d => d.avg);

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.text }]}>{t('history.heartRateTrend')}</Text>
      <LineChart
        data={{
          labels: labels,
          datasets: [
            {
              data: values,
            },
          ],
        }}
        width={Dimensions.get('window').width - 40}
        height={220}
        yAxisSuffix=" bpm"
        chartConfig={{
          backgroundColor: colors.card,
          backgroundGradientFrom: colors.card,
          backgroundGradientTo: colors.card,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(235, 87, 87, ${opacity})`,
          labelColor: (opacity = 1) => colors.text, 
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: colors.danger,
          },
          propsForBackgroundLines: {
            strokeDasharray: '', // Solid lines
            stroke: colors.border,
            strokeWidth: 0.5,
          }
        }}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
        withVerticalLabels={data.length < 15} // Hide labels if too many points
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
    alignSelf: 'flex-start',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  emptyContainer: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    // color handled in component
  },
});
