import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { PriorityFilter, StatusFilter } from '../store/taskStore';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';
import { ScalePressable } from './ScalePressable';

interface FilterBarProps {
  priority: PriorityFilter;
  status: StatusFilter;
  onPriorityChange: (priority: PriorityFilter) => void;
  onStatusChange: (status: StatusFilter) => void;
}

const statusOptions: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'incomplete', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

const priorityOptions: Array<{ value: PriorityFilter; label: string; dotColor: string }> = [
  { value: 'high', label: 'High', dotColor: appColors.high },
  { value: 'medium', label: 'Medium', dotColor: appColors.medium },
  { value: 'low', label: 'Low', dotColor: appColors.low },
];

export function FilterBar({
  priority,
  status,
  onPriorityChange,
  onStatusChange,
}: FilterBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {statusOptions.map((option) => {
        const selected = status === option.value;
        return (
          <ScalePressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            pressedScale={0.95}
            onPress={() => onStatusChange(option.value)}
            style={[
              styles.chip,
              selected ? styles.statusSelected : styles.chipUnselected,
            ]}
          >
            <Text style={selected ? styles.statusSelectedText : styles.statusUnselectedText}>
              {option.label}
            </Text>
          </ScalePressable>
        );
      })}

      {priorityOptions.map((option) => {
        const selected = priority === option.value;
        return (
          <ScalePressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            pressedScale={0.95}
            onPress={() => onPriorityChange(selected ? 'all' : option.value)}
            style={[
              styles.chip,
              styles.priorityChip,
              selected ? styles.prioritySelected : styles.chipUnselected,
            ]}
          >
            <View style={[styles.dot, { backgroundColor: option.dotColor }]} />
            <Text style={styles.priorityText}>{option.label}</Text>
          </ScalePressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  row: {
    paddingHorizontal: appSpacing.gutterXl,
    paddingBottom: appSpacing.gutterXs,
    gap: appSpacing.gutterSm,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: appSpacing.gutterMd,
    paddingVertical: 6,
    borderRadius: appRadius.full,
  },
  chipUnselected: {
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
  },
  statusSelected: {
    backgroundColor: appColors.primaryButton,
    borderWidth: 1,
    borderColor: appColors.primaryButton,
  },
  statusSelectedText: {
    ...appTypography.labelSm,
    color: appColors.onPrimary,
  },
  statusUnselectedText: {
    ...appTypography.labelSm,
    color: appColors.muted,
  },
  priorityChip: {
    gap: 6,
  },
  prioritySelected: {
    backgroundColor: appColors.cardLow,
    borderWidth: 1,
    borderColor: appColors.primaryButton,
  },
  priorityText: {
    ...appTypography.labelSm,
    color: appColors.text,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
