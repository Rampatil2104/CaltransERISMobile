// src/features/assessment/screens/GeneralInfo.tsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { requestLocationOnce } from '../../../lib/geo'; // adjust path if needed




export default function GeneralInfo({ navigation }: any) {
  const { data, setData } = useAssessmentForm();

  // Local editing state (avoids flicker while autosave runs in context)
  const [district, setDistrict] = useState(data.District ?? '');
  const [county, setCounty] = useState(data.County ?? '');
  const [route, setRoute] = useState(data.Route ?? '');
  const [postMile, setPostMile] = useState(String(data.PostMile ?? ''));
  const [recorder, setRecorder] = useState((data as any).RecorderName ?? '');

  // Seed dates ONCE (don’t ever set state during render)
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;

    const nowIso = new Date().toISOString();
    const patch: any = {};
    if (!data.Date) patch.Date = nowIso;
    if (!(data as any).DateIncidentReported) patch.DateIncidentReported = nowIso;
    if (Object.keys(patch).length) setData(patch);
  }, [data.Date, (data as any).DateIncidentReported, setData]);

  // Push local edits to context (called from onChangeText/onPress)
  const sync = useCallback(() => {
    setData({
      District: district,
      County: county,
      Route: route,
      PostMile: postMile ? Number(postMile) : 0,
      RecorderName: recorder,
    });
  }, [district, county, route, postMile, recorder, setData]);
const useGPS = async () => {
  try {
    const { latitude, longitude } = await requestLocationOnce();
    setData({ Latitude: String(latitude), Longitude: String(longitude) });
    Alert.alert('GPS', `Lat: ${latitude.toFixed(6)}, Lon: ${longitude.toFixed(6)}`);
  } catch (e: any) {
    Alert.alert('GPS error', e?.message ?? 'Unable to get location');
  }
};

  const goNext = () => {
    sync();
    navigation.navigate('IncidentType');
  };

  // You asked “can I also not change the data manually?” → set editable={false}
  const datesLine1 = data.Date ? new Date(data.Date).toLocaleString() : '';
  const datesLine2 = (data as any).DateIncidentReported
    ? new Date((data as any).DateIncidentReported).toLocaleString()
    : '';

  return (
    <View style={styles.wrap}>
      <Text style={styles.section}>General Info</Text>

      <Text style={styles.label}>Date</Text>
      <TextInput style={styles.input} value={datesLine1} editable={false} />

      <Text style={styles.label}>District</Text>
      <TextInput
        style={styles.input}
        value={district}
        onChangeText={setDistrict}
        onBlur={sync}
        placeholder="District"
      />

      <Text style={styles.label}>County</Text>
      <TextInput
        style={styles.input}
        value={county}
        onChangeText={setCounty}
        onBlur={sync}
        placeholder="County"
      />

      <Text style={styles.label}>Route</Text>
      <TextInput
        style={styles.input}
        value={route}
        onChangeText={setRoute}
        onBlur={sync}
        placeholder="Route"
      />

      <Text style={styles.label}>Post Mile</Text>
      <TextInput
        style={styles.input}
        value={postMile}
        onChangeText={setPostMile}
        onBlur={sync}
        keyboardType="numeric"
        placeholder="Post Mile"
      />

      <Text style={[styles.label, { marginTop: 14 }]}>Date Reported</Text>
      <TextInput style={styles.input} value={datesLine2} editable={false} />

      <Text style={styles.label}>Recorder / Contractor Name</Text>
      <TextInput
        style={styles.input}
        value={recorder}
        onChangeText={setRecorder}
        onBlur={sync}
        placeholder="Recorder / Contractor"
      />

      <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={useGPS}>
        <Text style={styles.btnGhostText}>Use GPS</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={goNext}>
        <Text style={styles.btnPrimaryText}>Next: Incident Type</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  section: { fontWeight: '700', marginBottom: 8 },
  label: { fontSize: 12, color: '#6b7280', marginTop: 8 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 6,
    paddingHorizontal: 10, backgroundColor: '#fff',
  },
  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
});
