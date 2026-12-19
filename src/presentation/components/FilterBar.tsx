import { StyleSheet, View } from 'react-native';
import { SegmentedButtons, Text } from 'react-native-paper';

import { PriorityFilter, StatusFilter } from '../store/taskStore';

interface FilterBarProps {
  priority: PriorityFilter;
  status: StatusFilter;
  onPriorityChange: (priority: PriorityFilter) => void;
  onStatusChange: (status: StatusFilter) => void;
}

export function FilterBar({
  priority,
  status,
  onPriorityChange,
  onStatusChange,
}: FilterBarProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Priority</Text>
      <SegmentedButtons
        value={priority}
        onValueChange={(value) => onPriorityChange(value as PriorityFilter)}
        buttons={[
          { value: 'all', label: 'All' },
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
        ]}
      />

      <Text style={styles.label}>Status</Text>
      <SegmentedButtons
        value={status}
        onValueChange={(value) => onStatusChange(value as StatusFilter)}
        buttons={[
          { value: 'all', label: 'All' },
          { value: 'completed', label: 'Completed' },
          { value: 'incomplete', label: 'Incomplete' },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  label: {
    marginTop: 8,
    marginBottom: 4,
  },
});
