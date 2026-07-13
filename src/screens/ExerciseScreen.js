import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Modal,
  Alert 
} from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, EXERCISE_TYPES } from '../constants';
import { getToday, formatDate } from '../utils';

const AddExerciseModal = ({ visible, onClose, onAdd }) => {
  const [selectedType, setSelectedType] = useState('walk');
  const [duration, setDuration] = useState('30');

  const handleAdd = () => {
    if (!duration) {
      Alert.alert('Error', 'Please enter duration');
      return;
    }

    const exercise = EXERCISE_TYPES.find(e => e.key === selectedType);
    const minutes = parseInt(duration, 10);
    const caloriesBurned = Math.round(minutes * exercise.caloriesPerMinute);

    onAdd({
      date: getToday(),
      type: selectedType,
      duration: minutes,
      caloriesBurned,
    });

    setDuration('30');
    setSelectedType('walk');
    onClose();
  };

  const selectedExercise = EXERCISE_TYPES.find(e => e.key === selectedType);
  const estimatedCalories = parseInt(duration, 10) * selectedExercise.caloriesPerMinute || 0;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Add Exercise</Text>
          
          <Text style={styles.sectionLabel}>Select Exercise Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.exerciseScroll}>
            {EXERCISE_TYPES.map(exercise => (
              <TouchableOpacity
                key={exercise.key}
                style={[
                  styles.exerciseOption,
                  selectedType === exercise.key && styles.exerciseOptionSelected
                ]}
                onPress={() => setSelectedType(exercise.key)}
              >
                <Text style={styles.exerciseIcon}>{exercise.icon}</Text>
                <Text style={[
                  styles.exerciseLabel,
                  selectedType === exercise.key && styles.exerciseLabelSelected
                ]}>
                  {exercise.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <Text style={styles.sectionLabel}>Duration (minutes)</Text>
          <TextInput
            style={styles.input}
            placeholder="30"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
          />
          
          <View style={styles.estimateCard}>
            <Text style={styles.estimateLabel}>Estimated Calories Burned</Text>
            <Text style={styles.estimateValue}>{estimatedCalories} kcal</Text>
          </View>
          
          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const ExerciseScreen = () => {
  const { exerciseEntries, addExerciseEntry, deleteExerciseEntry } = useApp();
  const [modalVisible, setModalVisible] = useState(false);
  
  const today = getToday();
  const todayEntries = exerciseEntries.filter(e => e.date === today);
  const totalCalories = todayEntries.reduce((sum, e) => sum + e.caloriesBurned, 0);
  const totalMinutes = todayEntries.reduce((sum, e) => sum + e.duration, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Exercise</Text>
        <Text style={styles.headerDate}>{formatDate(today)}</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{totalMinutes}</Text>
          <Text style={styles.summaryLabel}>minutes</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{totalCalories}</Text>
          <Text style={styles.summaryLabel}>kcal burned</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.quickAddButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.quickAddIcon}>+</Text>
        <Text style={styles.quickAddText}>Add Exercise</Text>
      </TouchableOpacity>

      <Text style={styles.listTitle}>Today's Exercises</Text>
      
      {todayEntries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🏃‍♂️</Text>
          <Text style={styles.emptyText}>No exercises logged today</Text>
          <Text style={styles.emptySubtext}>Tap "Add Exercise" to get started</Text>
        </View>
      ) : (
        todayEntries.map(entry => {
          const exercise = EXERCISE_TYPES.find(e => e.key === entry.type);
          return (
            <TouchableOpacity
              key={entry.id}
              style={styles.exerciseItem}
              onLongPress={() => {
                Alert.alert('Delete', `Delete this ${exercise.label}?`, [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => deleteExerciseEntry(entry.id) }
                ]);
              }}
            >
              <Text style={styles.itemIcon}>{exercise.icon}</Text>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{exercise.label}</Text>
                <Text style={styles.itemDuration}>{entry.duration} minutes</Text>
              </View>
              <Text style={styles.itemCalories}>{entry.caloriesBurned} kcal</Text>
            </TouchableOpacity>
          );
        })
      )}

      <AddExerciseModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={addExerciseEntry}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: COLORS.accent,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  headerDate: {
    fontSize: 16,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    padding: 16,
    marginTop: -20,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  quickAddButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickAddIcon: {
    fontSize: 24,
    color: COLORS.surface,
    marginRight: 8,
  },
  quickAddText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.surface,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: COLORS.text,
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  itemIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  itemDuration: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },
  itemCalories: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.accent,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  exerciseScroll: {
    marginBottom: 20,
  },
  exerciseOption: {
    alignItems: 'center',
    padding: 12,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    minWidth: 80,
  },
  exerciseOptionSelected: {
    backgroundColor: COLORS.primary,
  },
  exerciseIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  exerciseLabel: {
    fontSize: 12,
    color: COLORS.text,
  },
  exerciseLabelSelected: {
    color: COLORS.surface,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  estimateCard: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  estimateLabel: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  estimateValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.accent,
    marginTop: 4,
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelButtonText: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  addButton: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
  },
  addButtonText: {
    fontSize: 16,
    color: COLORS.surface,
    fontWeight: '600',
  },
});
