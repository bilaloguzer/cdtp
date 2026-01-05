/**
 * @file HistoryScreen.tsx
 * @description Geçmiş sağlık verileri ekranı
 * @author Health Wearable Team
 */

import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useHealthStore } from '../store/useHealthStore';
import { HeartRateChart } from '../components/charts/HeartRateChart';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Card } from '../components/common/Card';
import { useLanguage } from '../hooks/useLanguage';
import { Button } from '../components/common/Button'; 
import { exportHeartRateToCSV } from '../services/CSVService'; 
import { useTheme } from '../hooks/useTheme';
import { aggregateHeartRateData } from '../utils/dataUtils';

export const HistoryScreen = () => {
  const { heartRateHistory, loadHistory, isLoading } = useHealthStore();
  const [filter, setFilter] = useState<number>(1); // 1 gün
  const { t } = useLanguage();
  const { colors } = useTheme();

  useEffect(() => {
    loadHistory(filter);
  }, [filter, loadHistory]);

  const aggregatedData = useMemo(() => {
    return aggregateHeartRateData(heartRateHistory, filter);
  }, [heartRateHistory, filter]);

  const styles = getStyles(colors);

  const renderFilterButton = (days: number, label: string) => (
    <TouchableOpacity
      style={[styles.filterButton, filter === days && styles.filterButtonActive]}
      onPress={() => setFilter(days)}
    >
      <Text style={[styles.filterText, filter === days && styles.filterTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerBlock}>
        <View style={styles.headerRow}>
           <View>
             <View style={styles.pageIcon}>
                <Text style={{ fontSize: 32 }}>📊</Text>
              </View>
              <Text style={styles.title}>{t('history.pageTitle')}</Text>
           </View>
           <Button 
             title={t('history.export')} 
             onPress={() => exportHeartRateToCSV(heartRateHistory)} 
             variant="outline"
             style={styles.exportBtn}
             textStyle={{ fontSize: 12, color: colors.text }}
           />
        </View>
      </View>

      <View style={styles.filterContainer}>
        {renderFilterButton(1, t('history.last24h'))}
        {renderFilterButton(7, t('history.sevenDays'))}
        {renderFilterButton(30, t('history.thirtyDays'))}
      </View>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={[...aggregatedData].reverse()} // Show newest first in list
          keyExtractor={(item) => item.timestamp.toString()}
          ListHeaderComponent={
            <View>
              <HeartRateChart data={aggregatedData} />
              <Text style={styles.listTitle}>{t('history.recentMeasurements')}</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Card style={styles.itemCard}>
              <View style={styles.itemRow}>
                <View>
                  <Text style={styles.itemLabel}>{item.label}</Text>
                  <Text style={styles.itemSub}>{item.count} Readings</Text>
                </View>
                <View style={styles.statsContainer}>
                   <View style={styles.statBox}>
                      <Text style={styles.statLabel}>Avg</Text>
                      <Text style={styles.statValue}>{item.avg}</Text>
                   </View>
                   <View style={styles.statBox}>
                      <Text style={styles.statLabel}>Min</Text>
                      <Text style={styles.statValue}>{item.min}</Text>
                   </View>
                   <View style={styles.statBox}>
                      <Text style={styles.statLabel}>Max</Text>
                      <Text style={styles.statValue}>{item.max}</Text>
                   </View>
                </View>
              </View>
            </Card>
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>{t('history.noData')}</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerBlock: {
    padding: 20,
    paddingBottom: 0,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  exportBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 4,
    borderColor: colors.border,
  },
  pageIcon: {
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: colors.border, 
  },
  filterText: {
    color: colors.textLight,
    fontWeight: '500',
    fontSize: 14,
  },
  filterTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
  },
  listTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  itemCard: {
    marginVertical: 4,
    padding: 12,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  itemSub: {
    fontSize: 12,
    color: colors.textLight,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: colors.textLight,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textLight,
  },
});
