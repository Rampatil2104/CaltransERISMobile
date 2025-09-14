// src/features/assessment/screens/HomeScreen.tsx
import React, { useCallback } from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

// NOTE: this path is correct for: src/features/assessment/screens/HomeScreen.tsx
const ERIS = require('../../../assets/ERIS.jpg');

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { reset, clearDraft, loadDraft } = useAssessmentForm?.() ?? {};

  const goToWizard = useCallback((screen?: string) => {
    try {
      // 'create' must be the exact name of the Stack.Screen that mounts WizardNavigator
      // and WizardNavigator must have a screen named 'GeneralInfo'
      if (screen) {
        navigation.navigate('create', { screen });
      } else {
        navigation.navigate('create');
      }
    } catch {
      Alert.alert(
        'Navigation error',
        'Could not open the form wizard. Check that App.tsx has <Stack.Screen name="create" component={WizardNavigator} /> and WizardNavigator defines a screen named "GeneralInfo".'
      );
    }
  }, [navigation]);

  const onNewReport = useCallback(async () => {
    try {
      clearDraft?.();
      reset?.();
    } finally {
      goToWizard('GeneralInfo');
    }
  }, [clearDraft, reset, goToWizard]);

  const onContinue = useCallback(async () => {
    try {
      await loadDraft?.();
      // If you track the next step in storage, compute it here.
      goToWizard('GeneralInfo');
    } catch (e: any) {
      Alert.alert('No draft found', 'Starting a new report.');
      goToWizard('GeneralInfo');
    }
  }, [loadDraft, goToWizard]);

  return (
    <View style={styles.wrap}>
      <Image source={ERIS} style={styles.logo} />
      <Text style={styles.brand}>Assessments</Text>

      <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={onNewReport} testID="newReportBtn">
        <Text style={[styles.btnText, styles.btnTextPrimary]}>NEW REPORT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={onContinue} testID="continueBtn">
        <Text style={styles.btnText}>CONTINUE CURRENT REPORT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', paddingTop: 36, backgroundColor: '#fff' },
  logo: { width: 96, height: 96, borderRadius: 20, marginTop: 6, marginBottom: 8, resizeMode: 'contain' },
  brand: { fontSize: 14, color: '#6b7280', marginBottom: 18 },
  btn: { width: 320, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginVertical: 6 },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#fff' },
  btnText: { fontWeight: '700', color: '#111827' },
  btnTextPrimary: { color: '#fff' },
});
