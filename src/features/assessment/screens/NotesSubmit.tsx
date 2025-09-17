import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Section } from '../components/ui';
import { useAssessmentForm } from '../state/AssessmentFormContext';

// NotesSubmit.tsx (top)
const API_BASE =
  (globalThis as any).process?.env?.EXPO_PUBLIC_API_BASE ??
  'http://127.0.0.1:8080';

export default function NotesSubmit() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [notes, setNotes] = useState<string>(String((data as any)?.Observations ?? ''));
  const [busy, setBusy] = useState(false);
  
const commit = () =>
  (setData as any)((prev: any) => ({ ...prev, Observations: notes }));

  const back = () => {
    commit();
    nav.goBack();
  };

  const submit = async () => {
    try {
      commit();
      const id = (data as any)?.AssessmentID;
      if (!id) {
        Alert.alert('Missing ID', 'No AssessmentID found. Create/save the assessment first.');
        return;
      }
      setBusy(true);
      const res = await fetch(`${API_BASE}/api/AssessmentProfile/${id}/details`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Observations: notes }),
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      // go to a “done” screen or home. Adjust to your flow.
      nav.navigate('ReviewSubmit'); // or nav.navigate('HomeScreen')
    } catch (e: any) {
      Alert.alert('Submit failed', e?.message ?? 'Unknown error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={S.wrap}>
      <Section title="Observation and Notes" />
      <Text style={S.hint}>
        Landslide moving/developing rate, pavement/ground cracks with measurements; slope/bedding
        orientations; site access; potential causes; constraints; additional notes on checked boxes;
        site history; map cracks (location, length, displacements, depth, direction).
      </Text>

      <TextInput
        style={S.area}
        multiline
        textAlignVertical="top"
        placeholder="Type your observations here…"
        value={notes}
        onChangeText={setNotes}
      />

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back} disabled={busy}>
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={submit} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={S.btnPrimaryText}>Submit</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
  hint: { color: '#4B5563', fontSize: 12, lineHeight: 18, marginBottom: 8 },
  area: {
    minHeight: 160,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  rowBtns: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: {
    flex: 1, height: 44, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  btnPrimary: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
});
