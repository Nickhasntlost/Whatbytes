import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Button, SegmentedButtons, Text, TextInput } from 'react-native-paper';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { TaskPriority } from '../../domain/entities/Task';
import { ErrorText } from '../components/ErrorText';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskForm'>;

export function TaskFormScreen({ navigation, route }: Props) {
  const task = route.params.task;
  const user = useAuthStore((state) => state.user);
  const addTask = useTaskStore((state) => state.addTask);
  const editTask = useTaskStore((state) => state.editTask);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? new Date());
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleDateChange = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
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
      completed: task?.completed ?? false,
    };

    const saved = task
      ? await editTask(user.uid, task.id, input)
      : await addTask(user.uid, input);

    if (saved) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>
        {task ? 'Edit task' : 'Add task'}
      </Text>
      <TextInput
        label="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        label="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        style={styles.input}
      />
      <Button mode="outlined" onPress={() => setShowDatePicker(true)} style={styles.input}>
        Due: {dueDate.toLocaleDateString()}
      </Button>
      {showDatePicker ? (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
        />
      ) : null}
      <Text style={styles.label}>Priority</Text>
      <SegmentedButtons
        value={priority}
        onValueChange={(value) => setPriority(value as TaskPriority)}
        buttons={[
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
        ]}
        style={styles.input}
      />
      <ErrorText message={validationError ?? error} />
      <Button mode="contained" onPress={handleSave} loading={loading} disabled={loading}>
        Save task
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  label: {
    marginBottom: 8,
  },
});
