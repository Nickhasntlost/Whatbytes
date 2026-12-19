import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';

import { Task } from '../../domain/entities/Task';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';
import { FadeInView } from './FadeInView';
import { ScalePressable } from './ScalePressable';

interface TaskItemProps {
  task: Task;
  index?: number;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

function formatDueDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export function TaskItem({
  task,
  index = 0,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const checkScale = useRef(new Animated.Value(1)).current;
  const cardOpacity = useRef(new Animated.Value(task.completed ? 0.72 : 1)).current;
  const prevCompleted = useRef(task.completed);

  useEffect(() => {
    Animated.timing(cardOpacity, {
      toValue: task.completed ? 0.72 : 1,
      duration: 180,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    if (prevCompleted.current !== task.completed) {
      prevCompleted.current = task.completed;
      checkScale.setValue(0.8);
      Animated.spring(checkScale, {
        toValue: 1,
        friction: 5,
        tension: 260,
        useNativeDriver: true,
      }).start();
    }
  }, [task.completed, cardOpacity, checkScale]);

  const priorityLabel =
    task.priority === 'high'
      ? 'High Priority'
      : task.priority === 'medium'
      ? 'Medium Priority'
      : 'Low Priority';

  return (
    <FadeInView delay={Math.min(index, 6) * 35} offsetY={8}>
      <ScalePressable
        pressedScale={0.985}
        onPress={() => onEdit(task)}
        style={styles.pressableWrap}
      >
        <Animated.View style={[styles.container, { opacity: cardOpacity }]}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel={`Complete ${task.title}`}
            accessibilityState={{ checked: task.completed }}
            hitSlop={8}
            onPress={() => onToggle(task)}
          >
            <Animated.View
              style={[
                styles.checkbox,
                task.completed && styles.checkboxChecked,
                { transform: [{ scale: checkScale }] },
              ]}
            >
              {task.completed ? (
                <MaterialCommunityIcons
                  name="check"
                  size={14}
                  color={appColors.onPrimary}
                />
              ) : null}
            </Animated.View>
          </Pressable>

          <View style={styles.content}>
            <Text
              numberOfLines={2}
              style={[styles.title, task.completed && styles.completedText]}
            >
              {task.title}
            </Text>

            {task.description ? (
              <Text
                numberOfLines={1}
                style={[styles.description, task.completed && styles.completedText]}
              >
                {task.description}
              </Text>
            ) : null}

            <View style={styles.metaRow}>
              {task.priority === 'medium' ? (
                <View style={styles.mediumDot} />
              ) : null}
              <Text
                style={[
                  styles.priorityText,
                  task.priority === 'high'
                    ? styles.highText
                    : task.priority === 'low'
                    ? styles.lowText
                    : styles.mediumText,
                ]}
              >
                {priorityLabel}
              </Text>
              <Text style={styles.dueDate}> • {formatDueDate(task.dueDate)}</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Edit ${task.title}`}
              hitSlop={6}
              onPress={() => onEdit(task)}
              style={styles.actionButton}
            >
              <MaterialCommunityIcons
                name="pencil-outline"
                size={16}
                color={appColors.muted}
              />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Delete ${task.title}`}
              hitSlop={6}
              onPress={() => onDelete(task)}
              style={styles.actionButton}
            >
              <MaterialCommunityIcons
                name="trash-can-outline"
                size={16}
                color={appColors.error}
              />
            </Pressable>
          </View>
        </Animated.View>
      </ScalePressable>
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  pressableWrap: {
    marginHorizontal: appSpacing.gutterXl,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: appSpacing.gutterMd,
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    padding: appSpacing.gutterLg,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: appColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: appColors.low,
    borderColor: appColors.low,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...appTypography.titleMd,
    color: appColors.text,
  },
  description: {
    ...appTypography.bodySm,
    color: appColors.muted,
    marginTop: 2,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: appColors.muted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  mediumDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: appColors.warning,
    marginRight: 6,
  },
  priorityText: {
    ...appTypography.bodySm,
    fontFamily: 'Inter_500Medium',
  },
  highText: {
    color: appColors.error,
  },
  mediumText: {
    color: appColors.muted,
  },
  lowText: {
    color: appColors.success,
  },
  dueDate: {
    ...appTypography.bodySm,
    color: appColors.muted,
    fontVariant: ['tabular-nums'],
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 4,
  },
  actionButton: {
    padding: 4,
  },
});
