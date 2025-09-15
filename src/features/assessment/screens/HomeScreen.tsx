import React, { useCallback } from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
const ERIS = require('../../../assets/ERIS.jpg');

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { data, reset, clearDraft, loadDraft } = useAssessmentForm();

  const goToNextStep = useCallback(() => {
    const next =
      !data.District ? 'GeneralInfo'
      : !data.IncidentType?.length ? 'IncidentType'
      : typeof data.IsHighwayOpen === 'undefined' ? 'HighwayStatus'
      : 'ReviewSubmit';

    navigation.navigate('create', { screen: next });
  }, [data, navigation]);

  const onNewReport = useCallback(async () => {
    // start clean
    await clearDraft().catch(() => {});
    reset();
    navigation.navigate('create', { screen: 'GeneralInfo' });
  }, [clearDraft, reset, navigation]);

  const onContinue = useCallback(async () => {
    const ok = await loadDraft();
    if (!ok) {
      Alert.alert('No draft found', 'Start a new report instead?');
      return;
    }
    goToNextStep();
  }, [loadDraft, goToNextStep]);

  return (
    <View style={styles.wrap}>
      <Image source={ERIS} style={styles.logo} />
      <Text style={styles.brand}>Assessments</Text>

      <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={onNewReport}>
        <Text style={[styles.btnText, styles.btnTextPrimary]}>NEW REPORT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={onContinue}>
        <Text style={styles.btnText}>CONTINUE CURRENT REPORT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', paddingTop: 24, backgroundColor: '#fff' },
  logo: { width: 96, height: 96, borderRadius: 16, marginTop: 12, marginBottom: 8, resizeMode: 'contain' },
  brand: { fontSize: 14, color: '#6b7280', marginBottom: 12 },
  btn: { width: 320, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginVertical: 6 },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnText: { fontWeight: '600', color: '#111827' },
  btnTextPrimary: { color: 'white' },
});
