// src/features/assessment/screens/GeneralInfo.tsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { requestLocationOnce } from '../../../lib/geo'; // adjust path if needed

export default function GeneralInfo({ navigation }: any) {
  const { data, setData, applyDefaults } = useAssessmentForm();

  // Local edit state (prevents autosave flicker while typing)
  const [district, setDistrict] = useState(data.District ?? '');
  const [county, setCounty] = useState(data.County ?? '');
  const [route, setRoute] = useState(data.Route ?? '');
  const [postMile, setPostMile] = useState(
    data.PostMile === undefined || data.PostMile === null ? '' : String(data.PostMile)
  );
  const [recorder, setRecorder] = useState((data as any).RecorderName ?? '');
  const [lat, setLat] = useState(data.Latitude ?? '');
  const [lon, setLon] = useState(data.Longitude ?? '');

  // Seed dates ONCE (never set state during render)
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;

    const patch: any = {};
    if (!data.Date) patch.Date = new Date().toISOString();
    if (!(data as any).DateIncidentReported) patch.DateIncidentReported = new Date().toISOString();
    if (Object.keys(patch).length) setData(patch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const S = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 24 },
  section: { fontWeight: '700', marginBottom: 8 },
  label: { fontSize: 12, color: '#6b7280', marginTop: 8 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 6,
    paddingHorizontal: 10, backgroundColor: '#fff', marginTop: 6,
  },
  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnGhostText: { color: '#111827', fontWeight: '600', textAlign: 'center' },
  btnPrimary: { backgroundColor: '#2563eb', marginTop: 10 },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },

  // new
  footer: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    padding: 12, paddingBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderTopWidth: 1, borderTopColor: '#e5e7eb',
    gap: 10,
  },
});

  // Push local edits to context on blur / explicit save
  const sync = useCallback(() => {
    setData({
      District: district,
      County: county,
      Route: route,
      PostMile: postMile ? Number(postMile) : 0,
      RecorderName: recorder,
      Latitude: lat,
      Longitude: lon,
    });
  }, [district, county, route, postMile, recorder, lat, lon, setData]);

  const useGPS = async () => {
    try {
      const { latitude, longitude } = await requestLocationOnce();
      const latStr = String(latitude);
      const lonStr = String(longitude);
      setLat(latStr);
      setLon(lonStr);
      setData({ Latitude: latStr, Longitude: lonStr });
      Alert.alert('GPS', `Lat: ${latitude.toFixed(6)}\nLon: ${longitude.toFixed(6)}`);
    } catch (e: any) {
      Alert.alert('GPS error', e?.message ?? 'Unable to get location');
    }
  };

  const saveDefaults = async () => {
    await applyDefaults({
      District: district,
      County: county,
      Route: route,
      RecorderName: recorder,
    });
    Alert.alert('Saved', 'Defaults stored for future reports.');
  };

  const goNext = () => {
    sync();
    navigation.navigate('GeneralInfoPart2');
  };

  const dateStr = data.Date ? new Date(data.Date).toLocaleString() : '';
  const reportedStr = (data as any).DateIncidentReported
    ? new Date((data as any).DateIncidentReported).toLocaleString()
    : '';
return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
  >
    <ScrollView
      style={{ flex: 1, backgroundColor: '#fff' }}
      contentContainerStyle={S.scroll}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={S.section}>General Info</Text>

      <Text style={S.label}>Date</Text>
      <TextInput style={S.input} value={dateStr} editable={false} />

      <Text style={S.label}>District</Text>
      <TextInput style={S.input} value={district} onChangeText={setDistrict} onBlur={sync} placeholder="District" />

      <Text style={S.label}>County</Text>
      <TextInput style={S.input} value={county} onChangeText={setCounty} onBlur={sync} placeholder="County" />

      <Text style={S.label}>Route</Text>
      <TextInput style={S.input} value={route} onChangeText={setRoute} onBlur={sync} placeholder="Route" />

      <Text style={S.label}>Post Mile</Text>
      <TextInput style={S.input} value={postMile} onChangeText={setPostMile} onBlur={sync}
                 keyboardType="numeric" placeholder="Post Mile" />

      <Text style={[S.label, { marginTop: 14 }]}>Date Reported</Text>
      <TextInput style={S.input} value={reportedStr} editable={false} />

      <Text style={S.label}>Recorder / Contractor Name</Text>
      <TextInput style={S.input} value={recorder} onChangeText={setRecorder} onBlur={sync}
                 placeholder="Recorder / Contractor" />

      <Text style={[S.section, { marginTop: 14 }]}>Location</Text>

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={useGPS}>
        <Text style={S.btnGhostText}>Acquire latitude/longitude by phone</Text>
      </TouchableOpacity>

      <TextInput style={S.input} placeholder="Latitude"  value={lat} onChangeText={setLat} onBlur={sync} />
      <TextInput style={S.input} placeholder="Longitude" value={lon} onChangeText={setLon} onBlur={sync} />

      {/* Extra bottom space so last input isn't under the footer */}
      <View style={{ height: 140 }} />
    </ScrollView>

    {/* Sticky footer */}
    <View style={S.footer}>
      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={saveDefaults}>
        <Text style={S.btnGhostText}>* Save these entries for future reports</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={goNext}>
        <Text style={S.btnPrimaryText}>Next</Text>
      </TouchableOpacity>
    </View>
  </KeyboardAvoidingView>
);
}
