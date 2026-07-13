import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, ACTIVITY_LEVELS } from '../constants';
import { generateId, calculateTDEE } from '../utils';

export const ProfileScreen = ({ navigation }) => {
  const { userProfile, setUserProfile, addWeightEntry } = useApp();
  
  const [name, setName] = useState(userProfile?.name || '');
  const [weight, setWeight] = useState(userProfile?.weight?.toString() || '');
  const [targetWeight, setTargetWeight] = useState(userProfile?.targetWeight?.toString() || '');
  const [height, setHeight] = useState(userProfile?.height?.toString() || '');
  const [age, setAge] = useState(userProfile?.age?.toString() || '');
  const [gender, setGender] = useState(userProfile?.gender || 'male');
  const [activityLevel, setActivityLevel] = useState(userProfile?.activityLevel || 'moderate');

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || '');
      setWeight(userProfile.weight?.toString() || '');
      setTargetWeight(userProfile.targetWeight?.toString() || '');
      setHeight(userProfile.height?.toString() || '');
      setAge(userProfile.age?.toString() || '');
      setGender(userProfile.gender || 'male');
      setActivityLevel(userProfile.activityLevel || 'moderate');
    }
  }, [userProfile]);

  const handleSave = () => {
    if (!weight || !height || !age) {
      Alert.alert('Error', 'Please fill in weight, height, and age');
      return;
    }

    const profile = {
      id: userProfile?.id || generateId(),
      name,
      weight: parseFloat(weight),
      targetWeight: parseFloat(targetWeight) || parseFloat(weight),
      height: parseFloat(height),
      age: parseInt(age, 10),
      gender,
      activityLevel,
      goal: parseFloat(targetWeight) < parseFloat(weight) ? 'lose' : 'maintain',
      createdAt: userProfile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setUserProfile(profile);
    
    // Also log the weight
    if (weight) {
      addWeightEntry(parseFloat(weight));
    }

    Alert.alert('Success', 'Profile saved successfully!');
    navigation?.goBack();
  };

  const tempProfile = {
    weight: parseFloat(weight) || 70,
    targetWeight: parseFloat(targetWeight) || 65,
    height: parseFloat(height) || 170,
    age: parseInt(age, 10) || 30,
    gender,
    activityLevel,
  };
  
  const tdee = weight && height && age ? calculateTDEE(tempProfile) : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSubtitle}>Your fitness information</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Current Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="70"
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Target Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="65"
          value={targetWeight}
          onChangeText={setTargetWeight}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="170"
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="30"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.optionRow}>
          {['male', 'female', 'other'].map(g => (
            <TouchableOpacity
              key={g}
              style={[styles.option, gender === g && styles.optionSelected]}
              onPress={() => setGender(g)}
            >
              <Text style={[styles.optionText, gender === g && styles.optionTextSelected]}>
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Activity Level</Text>
        {ACTIVITY_LEVELS.map(level => (
          <TouchableOpacity
            key={level.key}
            style={[styles.activityOption, activityLevel === level.key && styles.activityOptionSelected]}
            onPress={() => setActivityLevel(level.key)}
          >
            <View style={[styles.radio, activityLevel === level.key && styles.radioSelected]} />
            <Text style={styles.activityLabel}>{level.label}</Text>
          </TouchableOpacity>
        ))}

        {tdee > 0 && (
          <View style={styles.tdeeCard}>
            <Text style={styles.tdeeLabel}>Your Daily Energy Expenditure</Text>
            <Text style={styles.tdeeValue}>{tdee} kcal/day</Text>
            <Text style={styles.tdeeHint}>
              To lose weight, eat less than this amount
            </Text>
          </View>
        )}

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Profile</Text>
        </TouchableOpacity>
      </View>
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
    backgroundColor: COLORS.primary,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  form: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optionRow: {
    flexDirection: 'row',
  },
  option: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    borderRadius: 8,
  },
  optionSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.text,
  },
  optionTextSelected: {
    color: COLORS.surface,
    fontWeight: '600',
  },
  activityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activityOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#E8F5E9',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: 12,
  },
  radioSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  activityLabel: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  tdeeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  tdeeLabel: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  tdeeValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginVertical: 8,
  },
  tdeeHint: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.surface,
  },
});
