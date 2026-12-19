import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button, Checkbox, Text } from 'react-native-paper';

import { Task } from '../../domain/entities/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  return (
    <View style={styles.container}>
      <Checkbox
        status={task.completed ? 'checked' : 'unchecked'}
        onPress={() => onToggle(task)}
      />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          {task.completed ? (
            <MaterialCommunityIcons
              name="check-circle"
              size={20}
              color="#2e7d32"
              style={styles.completedIcon}
            />
          ) : null}
          <Text variant="titleMedium" style={task.completed ? styles.completed : undefined}>
            {task.title}
          </Text>
        </View>
        {task.description ? <Text numberOfLines={2}>{task.description}</Text> : null}
        <Text>Due: {task.dueDate.toLocaleDateString()}</Text>
        <Text>Priority: {task.priority}</Text>
        <View style={styles.actions}>
          <Button compact onPress={() => onEdit(task)}>Edit</Button>
          <Button compact textColor="#b00020" onPress={() => onDelete(task)}>Delete</Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 12,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedIcon: {
    marginRight: 6,
  },
  completed: {
    textDecorationLine: 'line-through',
  },
  actions: {
    flexDirection: 'row',
  },
});
