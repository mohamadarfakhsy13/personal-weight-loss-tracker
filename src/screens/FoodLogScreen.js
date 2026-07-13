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
import { COLORS, MEAL_TYPES } from '../constants';
import { getToday, formatDate } from '../utils';

const AddFoodModal = ({ visible, mealType, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [quantity, setQuantity] = useState('1');

  const handleAdd = () => {
    if (!name.trim() || !calories) {
      Alert.alert('Error', 'Please fill in food name and calories');
      return;
    }

    onAdd({
      date: getToday(),
      mealType,
      name: name.trim(),
      calories: parseInt(calories, 10),
      quantity: parseFloat(quantity) || 1,
      unit: 'serving',
    });

    setName('');
    setCalories('');
    setQuantity('1');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Add {MEAL_TYPES.find(m => m.key === mealType)?.label}</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Food name"
            value={name}
            onChangeText={setName}
            autoFocus
          />
          
          <TextInput
            style={styles.input}
            placeholder="Calories"
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />
          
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

const MealSection = ({ mealType, entries, onAdd, onDelete }) => {
  const meal = MEAL_TYPES.find(m => m.key === mealType);
  const totalCalories = entries.reduce((sum, e) => sum + e.calories, 0);

  return (
    <View style={styles.mealSection}>
      <View style={styles.mealHeader}>
        <Text style={styles.mealIcon}>{meal.icon}</Text>
        <Text style={styles.mealTitle}>{meal.label}</Text>
        <Text style={styles.mealCalories}>{totalCalories} kcal</Text>
        <TouchableOpacity style={styles.addMealButton} onPress={onAdd}>
          <Text style={styles.addMealButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      
      {entries.map(entry => (
        <TouchableOpacity 
          key={entry.id} 
          style={styles.foodItem}
          onLongPress={() => {
            Alert.alert('Delete', `Delete ${entry.name}?`, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => onDelete(entry.id) }
            ]);
          }}
        >
          <View style={styles.foodInfo}>
            <Text style={styles.foodName}>{entry.name}</Text>
            <Text style={styles.foodQuantity}>
              {entry.quantity} {entry.unit}
            </Text>
          </View>
          <Text style={styles.foodCalories}>{entry.calories}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export const FoodLogScreen = () => {
  const { foodEntries, addFoodEntry, deleteFoodEntry } = useApp();
  const [modalMealType, setModalMealType] = useState(null);
  
  const today = getToday();
  const todayEntries = foodEntries.filter(e => e.date === today);
  const totalCalories = todayEntries.reduce((sum, e) => sum + e.calories, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Food Log</Text>
        <Text style={styles.headerDate}>{formatDate(today)}</Text>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Today</Text>
        <Text style={styles.totalValue}>{totalCalories} kcal</Text>
      </View>

      {MEAL_TYPES.map(meal => (
        <MealSection
          key={meal.key}
          mealType={meal.key}
          entries={todayEntries.filter(e => e.mealType === meal.key)}
          onAdd={() => setModalMealType(meal.key)}
          onDelete={deleteFoodEntry}
        />
      ))}

      <AddFoodModal
        visible={modalMealType !== null}
        mealType={modalMealType || 'breakfast'}
        onClose={() => setModalMealType(null)}
        onAdd={addFoodEntry}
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
    backgroundColor: COLORS.secondary,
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
  totalCard: {
    backgroundColor: COLORS.surface,
    margin: 16,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  totalLabel: {
    fontSize: 18,
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  mealSection: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  mealIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },
  mealCalories: {
    fontSize: 16,
    color: COLORS.textLight,
    marginRight: 12,
  },
  addMealButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMealButtonText: {
    fontSize: 20,
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  foodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingLeft: 52,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    color: COLORS.text,
  },
  foodQuantity: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },
  foodCalories: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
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
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 12,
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
