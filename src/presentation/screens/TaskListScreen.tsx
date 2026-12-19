import { useEffect, useMemo } from 'react';
import { Alert, FlatList, ListRenderItemInfo, RefreshControl, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, FAB, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { selectVisibleTasks, useTaskStore } from '../store/taskStore';
import { Task } from '../../domain/entities/Task';
import { TaskItem } from '../components/TaskItem';
import { ErrorText } from '../components/ErrorText';
import { FilterBar } from '../components/FilterBar';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskList'>;

export function TaskListScreen({ navigation }: Props) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const tasks = useTaskStore((state) => state.tasks);
  const filters = useTaskStore((state) => state.filters);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const removeTask = useTaskStore((state) => state.removeTask);
  const toggleComplete = useTaskStore((state) => state.toggleComplete);
  const setFilters = useTaskStore((state) => state.setFilters);
  const visibleTasks = useMemo(
    () => selectVisibleTasks({ tasks, filters }),
    [tasks, filters],
  );

  useEffect(() => {
    if (user) {
      void fetchTasks(user.uid);
    }
  }, [user, fetchTasks]);

  const confirmDelete = (task: Task) => {
    Alert.alert('Delete task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (user) {
            void removeTask(user.uid, task.id);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="titleMedium">{user?.email}</Text>
        <Button compact onPress={() => void logout()}>Logout</Button>
      </View>
      <ErrorText message={error} />

      <FilterBar
        priority={filters.priority}
        status={filters.status}
        onPriorityChange={(priority) => setFilters({ priority })}
        onStatusChange={(status) => setFilters({ status })}
      />

      {loading && tasks.length === 0 ? (
        <View style={styles.center}><ActivityIndicator /></View>
      ) : (
        <FlatList<Task>
          data={visibleTasks}
          keyExtractor={(task) => task.id}
          contentContainerStyle={visibleTasks.length === 0 ? styles.emptyList : undefined}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={() => {
                if (user) void fetchTasks(user.uid);
              }}
            />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>
              {tasks.length === 0 ? 'No tasks yet' : 'No tasks match these filters'}
            </Text>
          }
          renderItem={(info: ListRenderItemInfo<Task>) => (
            <TaskItem
              task={info.item}
              onToggle={(task) => {
                if (user) void toggleComplete(user.uid, task.id, !task.completed);
              }}
              onEdit={(task) => navigation.navigate('TaskForm', { task })}
              onDelete={confirmDelete}
            />
          )}
        />
      )}

      <FAB
        icon={() => <MaterialCommunityIcons name="plus" size={24} color="#fff" />}
        style={styles.fab}
        onPress={() => navigation.navigate('TaskForm', {})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyList: {
    flexGrow: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: 48,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
