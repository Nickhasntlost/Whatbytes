import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Easing,
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { selectVisibleTasks, useTaskStore } from '../store/taskStore';
import { Task } from '../../domain/entities/Task';
import { AppHeader } from '../components/AppHeader';
import { BottomNavBar, NavTab } from '../components/BottomNavBar';
import {
  EmptyNotepadDoodle,
  FabArrowDoodle,
  MistyMountainBackdrop,
} from '../components/Doodles';
import { ErrorText } from '../components/ErrorText';
import { FadeInView } from '../components/FadeInView';
import { FilterBar } from '../components/FilterBar';
import { ScalePressable } from '../components/ScalePressable';
import { TaskItem } from '../components/TaskItem';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskList'>;

export function TaskListScreen({ navigation, route }: Props) {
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

  const [activeTab, setActiveTab] = useState<NavTab>(route.params?.tab ?? 'home');

  useEffect(() => {
    if (route.params?.tab) {
      setActiveTab(route.params.tab);
    }
  }, [route.params?.tab]);

  useEffect(() => {
    if (user) void fetchTasks(user.uid);
  }, [user, fetchTasks]);

  const visibleTasks = useMemo(
    () => selectVisibleTasks({ tasks, filters }),
    [tasks, filters],
  );

  const confirmDelete = (task: Task) => {
    Alert.alert('Delete task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (user) void removeTask(user.uid, task.id);
        },
      },
    ]);
  };

  const handleSelectTab = (tab: NavTab) => {
    if (tab === 'profile') {
      navigation.navigate('Profile');
      return;
    }
    setActiveTab(tab);
    if (tab === 'home') {
      setFilters({ priority: 'all', status: 'all' });
    } else if (tab === 'calendar') {
      setFilters({ status: 'incomplete' });
    } else if (tab === 'tasks') {
      setFilters({ status: 'all' });
    }
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const progress = tasks.length === 0 ? 0 : completedCount / tasks.length;
  const progressAnim = useRef(new Animated.Value(progress)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 280,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: false,
    }).start();
  }, [progress, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader
        email={user?.email}
        onProfilePress={() => navigation.navigate('Profile')}
        onLogout={() => void logout()}
      />

      <View style={styles.main}>
        {tasks.length > 0 ? (
          <FadeInView offsetY={8}>
            <View style={styles.progressBanner}>
              <MistyMountainBackdrop />

              <View style={styles.progressContent}>
                <View>
                  <Text style={styles.weekLabel}>This week</Text>
                  <View style={styles.countRow}>
                    <Text style={styles.progressNumber}>
                      {completedCount} / {tasks.length}
                    </Text>
                    <Text style={styles.progressUnit}>tasks</Text>
                  </View>
                </View>

                <ScalePressable
                  pressedScale={0.95}
                  onPress={() => setFilters({ status: 'incomplete' })}
                  style={styles.keepGoingButton}
                >
                  <Text style={styles.keepGoing}>Keep going</Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={16}
                    color={appColors.onPrimary}
                  />
                </ScalePressable>
              </View>

              <View style={styles.progressTrack}>
                <Animated.View
                  style={[styles.progressFill, { width: progressWidth }]}
                />
              </View>
            </View>
          </FadeInView>
        ) : null}

        <FilterBar
          priority={filters.priority}
          status={filters.status}
          onPriorityChange={(priority) => setFilters({ priority })}
          onStatusChange={(status) => setFilters({ status })}
        />

        {error ? (
          <View style={styles.errorWrap}>
            <ErrorText message={error} />
          </View>
        ) : null}

        {loading && tasks.length === 0 ? (
          <View style={styles.center}>
            <ActivityIndicator color={appColors.primaryButton} />
          </View>
        ) : (
          <FlatList<Task>
            data={visibleTasks}
            keyExtractor={(task) => task.id}
            style={styles.list}
            contentContainerStyle={
              visibleTasks.length === 0 ? styles.emptyList : styles.listContent
            }
            ItemSeparatorComponent={() => <View style={styles.cardGap} />}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                tintColor={appColors.primaryButton}
                onRefresh={() => {
                  if (user) void fetchTasks(user.uid);
                }}
              />
            }
            ListEmptyComponent={
              <FadeInView style={styles.emptyState} offsetY={12}>
                <View style={styles.emptyIconCircle}>
                  <EmptyNotepadDoodle />
                </View>
                <Text style={styles.emptyTitle}>All clear for now</Text>
                <Text style={styles.emptyBody}>
                  {tasks.length === 0
                    ? 'You have no tasks here yet. Pull down to refresh or tap + to add your next step.'
                    : 'No tasks match these filters. Try another chip or add a new task.'}
                </Text>

                <View style={styles.emptyHintRow}>
                  <Text style={styles.emptyHintText}>Start with one</Text>
                  <FabArrowDoodle />
                </View>
              </FadeInView>
            }
            renderItem={(info: ListRenderItemInfo<Task>) => (
              <TaskItem
                task={info.item}
                index={info.index}
                onToggle={(task) => {
                  if (user) void toggleComplete(user.uid, task.id, !task.completed);
                }}
                onEdit={(task) => navigation.navigate('TaskForm', { task })}
                onDelete={confirmDelete}
              />
            )}
          />
        )}
      </View>

      <BottomNavBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onAddPress={() => navigation.navigate('TaskForm', {})}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  main: {
    flex: 1,
    paddingTop: appSpacing.gutterLg,
    gap: appSpacing.gutterLg,
  },
  progressBanner: {
    minHeight: 124,
    marginHorizontal: appSpacing.gutterXl,
    borderRadius: appRadius.lg,
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: appSpacing.gutterLg,
  },
  progressContent: {
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  weekLabel: {
    ...appTypography.bodySm,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: appSpacing.gutterXs,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: appSpacing.gutterSm,
  },
  progressNumber: {
    ...appTypography.headlineLg,
    color: appColors.onPrimary,
    fontVariant: ['tabular-nums'],
  },
  progressUnit: {
    ...appTypography.bodySm,
    color: 'rgba(255,255,255,0.9)',
  },
  keepGoingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  keepGoing: {
    ...appTypography.labelMd,
    color: appColors.onPrimary,
  },
  progressTrack: {
    zIndex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginTop: appSpacing.gutterMd,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: appColors.onPrimary,
  },
  errorWrap: {
    paddingHorizontal: appSpacing.gutterXl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: appSpacing.gutterLg,
  },
  cardGap: {
    height: appSpacing.gutterMd,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: appSpacing.gutterLg,
    paddingVertical: 24,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: appSpacing.gutterLg,
  },
  emptyTitle: {
    ...appTypography.headlineMd,
    color: appColors.text,
    textAlign: 'center',
    marginBottom: appSpacing.gutterXs,
  },
  emptyBody: {
    ...appTypography.bodyMd,
    color: appColors.muted,
    textAlign: 'center',
    maxWidth: 260,
  },
  emptyHintRow: {
    marginTop: 40,
    alignSelf: 'flex-end',
    paddingRight: appSpacing.gutterLg,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: appSpacing.gutterXs,
  },
  emptyHintText: {
    ...appTypography.handwrittenMd,
    color: appColors.muted,
    transform: [{ rotate: '-3deg' }],
  },
});
