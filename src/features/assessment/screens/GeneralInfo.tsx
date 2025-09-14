import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import { check, request, openSettings, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function GeneralInfo() {
  const navigation = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [busy, setBusy] = useState(false);

  const onUseGPS = async () => {
    try {
      setBusy(true);
      // iOS only here; add Android if needed
      const perm = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
      let status = await check(perm);
      if (status === RESULTS.DENIED) status = await request(perm);

      if (status !== RESULTS.GRANTED) {
        Alert.alert(
          'Location permission needed',
          'Enable location permission in Settings to auto-fill GPS.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSettings().catch(() => {}) },
          ],
        );
        return;
      }

      await new Promise<void>((resolve, reject) => {
        Geolocation.getCurrentPosition(
          pos => {
            const { latitude, longitude } = pos.coords;
            setData({ Latitude: String(latitude), Longitude: String(longitude) });
            resolve();
          },
          err => reject(err),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
        );
      });
    } catch (e: any) {
      Alert.alert('GPS error', e?.message ?? 'Unable to get current location');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={S.wrap}>
      <Text style={S.section}>General Info</Text>

      <TextInput
        style={S.input}
        placeholder="District"
        value={data.District ?? ''}
        onChangeText={v => setData({ District: v })}
      />
      <TextInput
        style={S.input}
        placeholder="County"
        value={data.County ?? ''}
        onChangeText={v => setData({ County: v })}
      />
      <TextInput
        style={S.input}
        placeholder="Route"
        value={data.Route ?? ''}
        onChangeText={v => setData({ Route: v })}
      />
      <TextInput
        style={S.input}
        placeholder="Post Mile"
        keyboardType="numeric"
        value={data.PostMile?.toString() ?? ''}
        onChangeText={v => setData({ PostMile: v })}
      />

      <TouchableOpacity style={S.gpsBtn} onPress={onUseGPS} disabled={busy}>
        {busy ? <ActivityIndicator /> : <Text>Use GPS</Text>}
      </TouchableOpacity>

      {data.Latitude && data.Longitude ? (
        <Text style={S.gpsText}>
          GPS: {data.Latitude}, {data.Longitude}
        </Text>
      ) : null}

      <TouchableOpacity style={S.nextLink} onPress={() => navigation.navigate('IncidentType')}>
        <Text style={S.nextText}>Next: Incident Type</Text>
      </TouchableOpacity>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  section: { fontWeight: '700', marginBottom: 8 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 6, paddingHorizontal: 10, marginVertical: 6,
  },
  gpsBtn: { height: 40, borderRadius: 6, borderWidth: 1, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center', marginVertical: 8 },
  gpsText: { color: '#4B5563', marginBottom: 8 },
  nextLink: { marginTop: 8, alignItems: 'center' },
  nextText: { color: '#2563eb' },
});
