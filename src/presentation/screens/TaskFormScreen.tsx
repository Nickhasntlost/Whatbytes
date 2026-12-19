import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActivityIndicator, Text } from 'react-native-paper';
import DateTimePicker, { DateTimePickerChangeEvent } from '@react-native-community/datetimepicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { TaskPriority } from '../../domain/entities/Task';
import { PencilDoodle } from '../components/Doodles';
import { ErrorText } from '../components/ErrorText';
import { FormField } from '../components/FormField';
import { ScalePressable } from '../components/ScalePressable';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskForm'>;

function getWeekDates(selected: Date): Date[] {
  const start = new Date(selected);
  const day = start.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  start.setHours(12, 0, 0, 0);
  start.setDate(start.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function sameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const priorityOptions: Array<{ value: TaskPriority; label: string; color: string }> = [
  { value: 'high', label: 'High', color: appColors.high },
  { value: 'medium', label: 'Medium', color: appColors.medium },
  { value: 'low', label: 'Low', color: appColors.low },
];

export function TaskFormScreen({ navigation, route }: Props) {
  const task = route.params?.task;
  const insets = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const addTask = useTaskStore((state) => state.addTask);
  const editTask = useTaskStore((state) => state.editTask);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? new Date());
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'high');
  const [completed, setCompleted] = useState(task?.completed ?? false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const sheetSlide = useRef(new Animated.Value(28)).current;
  const sheetFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(sheetSlide, {
        toValue: 0,
        duration: 240,
        easing: Easing.bezier(0.2, 0, 0, 1),
        useNativeDriver: true,
      }),
      Animated.timing(sheetFade, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  }, [sheetFade, sheetSlide]);

  const weekDates = getWeekDates(dueDate);

  const handleDateChange = (_event: DateTimePickerChangeEvent, selectedDate: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    setDueDate(selectedDate);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setValidationError('Title is required.');
      return;
    }
    if (!user) {
      setValidationError('You must be logged in.');
      return;
    }

    setValidationError(null);
    const input = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      completed: task ? completed : false,
    };

    const saved = task
      ? await editTask(user.uid, task.id, input)
      : await addTask(user.uid, input);

    if (saved) {
      navigation.goBack();
    }
  };

  return (
    <View style={[styles.scrim, { paddingTop: Math.max(insets.top, 16) + 16 }]}>
      <Pressable
        accessibilityLabel="Close task sheet"
        onPress={() => navigation.goBack()}
        style={styles.backdropTap}
      />

      <KeyboardAvoidingView
        style={styles.sheetWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Animated.View
          style={[
            styles.sheet,
            {
              paddingBottom: Math.max(insets.bottom, appSpacing.gutterXl),
              opacity: sheetFade,
              transform: [{ translateY: sheetSlide }],
            },
          ]}
        >
          <View style={styles.dragHandle} />

          <View style={styles.backRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={8}
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={22}
                color={appColors.text}
              />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.formScrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.sheetHeader}>
              <View>
                <Text style={styles.title}>{task ? 'Edit Task' : 'New Task'}</Text>
                <Text style={styles.subtitle}>Plan today. Build tomorrow.</Text>
              </View>
              <PencilDoodle />
            </View>

            <View style={styles.form}>
              <FormField
                label="Title"
                value={title}
                onChangeText={setTitle}
                placeholder="Task title"
              />

              <FormField
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Add details..."
                multiline
                numberOfLines={3}
              />

              <View style={styles.sectionBlock}>
                <View style={styles.dateHeaderRow}>
                  <Text style={styles.sectionLabel}>Due Date Picker</Text>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Pick custom date"
                    hitSlop={8}
                    onPress={() => setShowDatePicker((prev) => !prev)}
                  >
                    <MaterialCommunityIcons
                      name="calendar-blank-outline"
                      size={18}
                      color={appColors.muted}
                    />
                  </Pressable>
                </View>

                <View style={styles.weekCard}>
                  {weekDates.map((date) => {
                    const selected = sameDay(date, dueDate);
                    return (
                      <ScalePressable
                        key={date.toISOString()}
                        containerStyle={styles.flexItem}
                        pressedScale={0.92}
                        onPress={() => setDueDate(date)}
                        style={[styles.dayCell, selected && styles.dayCellSelected]}
                      >
                        <Text
                          style={[
                            styles.dayName,
                            selected && styles.dayTextSelected,
                          ]}
                        >
                          {weekdayNames[date.getDay()]}
                        </Text>
                        <Text
                          style={[
                            styles.dayNumber,
                            selected && styles.dayTextSelected,
                          ]}
                        >
                          {date.getDate()}
                        </Text>
                      </ScalePressable>
                    );
                  })}
                </View>

                {showDatePicker ? (
                  <DateTimePicker
                    value={dueDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onValueChange={handleDateChange}
                    onDismiss={() => setShowDatePicker(false)}
                  />
                ) : null}
              </View>

              <View style={styles.sectionBlock}>
                <Text style={styles.sectionLabel}>Priority</Text>
                <View style={styles.priorityRow}>
                  {priorityOptions.map((option) => {
                    const selected = priority === option.value;
                    return (
                      <ScalePressable
                        key={option.value}
                        containerStyle={styles.flexItem}
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        pressedScale={0.95}
                        onPress={() => setPriority(option.value)}
                        style={[
                          styles.priorityOption,
                          selected && styles.prioritySelected,
                        ]}
                      >
                        <View
                          style={[styles.priorityDot, { backgroundColor: option.color }]}
                        />
                        <Text style={styles.priorityText}>{option.label}</Text>
                      </ScalePressable>
                    );
                  })}
                </View>
              </View>

              {task ? (
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: completed }}
                  onPress={() => setCompleted((prev) => !prev)}
                  style={styles.statusToggleCard}
                >
                  <View style={styles.statusToggleLeft}>
                    <View
                      style={[
                        styles.checkbox,
                        completed && styles.checkboxChecked,
                      ]}
                    >
                      {completed ? (
                        <MaterialCommunityIcons
                          name="check"
                          size={14}
                          color={appColors.onPrimary}
                        />
                      ) : null}
                    </View>
                    <Text style={styles.statusToggleLabel}>Mark as completed</Text>
                  </View>
                  <Text style={styles.statusToggleState}>
                    {completed ? 'Done' : 'Active'}
                  </Text>
                </Pressable>
              ) : null}

              <ErrorText message={validationError ?? error} />

              <ScalePressable
                accessibilityRole="button"
                accessibilityLabel="Save Task"
                pressedScale={0.975}
                onPress={handleSave}
                disabled={loading}
                style={[
                  styles.saveButton,
                  loading && styles.saveButtonPressed,
                ]}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={appColors.onPrimary} />
                ) : (
                  <>
                    <Text style={styles.saveButtonText}>Save Task</Text>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={18}
                      color={appColors.onPrimary}
                    />
                  </>
                )}
              </ScalePressable>
            </View>
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(30, 29, 26, 0.6)',
    justifyContent: 'flex-end',
  },
  backdropTap: {
    height: 12,
  },
  sheetWrap: {
    flex: 1,
  },
  sheet: {
    flex: 1,
    backgroundColor: appColors.background,
    borderTopLeftRadius: appRadius.xl,
    borderTopRightRadius: appRadius.xl,
    paddingHorizontal: appSpacing.gutterXl,
    paddingTop: appSpacing.gutterMd,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: appColors.border,
    alignSelf: 'center',
    marginBottom: appSpacing.gutterLg,
  },
  backRow: {
    marginBottom: appSpacing.gutterMd,
    alignItems: 'flex-start',
  },
  backButton: {
    padding: 4,
    marginLeft: -4,
    borderRadius: appRadius.full,
  },
  pressed: {
    backgroundColor: appColors.cardLow,
  },
  scroll: {
    flex: 1,
  },
  formScrollContent: {
    flexGrow: 1,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: appSpacing.gutterXl,
  },
  title: {
    ...appTypography.headlineLg,
    color: appColors.text,
    marginBottom: appSpacing.gutterXs,
  },
  subtitle: {
    ...appTypography.bodyMd,
    color: appColors.muted,
  },
  form: {
    flex: 1,
    gap: appSpacing.gutterLg,
  },
  sectionBlock: {
    gap: appSpacing.gutterSm,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    ...appTypography.labelMd,
    color: appColors.text,
  },
  weekCard: {
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    padding: appSpacing.gutterSm,
    flexDirection: 'row',
    gap: appSpacing.gutterXs,
  },
  flexItem: {
    flex: 1,
  },
  dayCell: {
    paddingVertical: 6,
    borderRadius: appRadius.sm,
    alignItems: 'center',
    gap: 2,
  },
  dayCellSelected: {
    backgroundColor: appColors.primaryButton,
  },
  dayName: {
    ...appTypography.labelSm,
    color: appColors.muted,
  },
  dayNumber: {
    ...appTypography.labelMd,
    color: appColors.text,
    fontVariant: ['tabular-nums'],
  },
  dayTextSelected: {
    color: appColors.onPrimary,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: appSpacing.gutterSm,
  },
  priorityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: appSpacing.gutterSm,
    paddingHorizontal: appSpacing.gutterMd,
    borderRadius: appRadius.md,
    borderWidth: 1,
    borderColor: appColors.border,
    backgroundColor: appColors.card,
  },
  prioritySelected: {
    backgroundColor: appColors.cardLow,
    borderColor: appColors.primaryButton,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityText: {
    ...appTypography.labelMd,
    color: appColors.text,
  },
  statusToggleCard: {
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    paddingHorizontal: appSpacing.gutterLg,
    paddingVertical: appSpacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: appSpacing.gutterMd,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: appColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: appColors.low,
    borderColor: appColors.low,
  },
  statusToggleLabel: {
    ...appTypography.labelMd,
    color: appColors.text,
  },
  statusToggleState: {
    ...appTypography.bodySm,
    color: appColors.muted,
  },
  saveButton: {
    marginTop: 'auto',
    width: '100%',
    height: 46,
    borderRadius: appRadius.md,
    backgroundColor: appColors.primaryButton,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: appSpacing.gutterSm,
  },
  saveButtonPressed: {
    opacity: 0.9,
  },
  saveButtonText: {
    ...appTypography.labelLg,
    color: appColors.onPrimary,
  },
});
