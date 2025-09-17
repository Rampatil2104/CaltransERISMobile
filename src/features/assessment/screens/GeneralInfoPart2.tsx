import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

const ERIS = require('../../../assets/ERIS.jpg');

export default function GeneralInfoPart2() {
  const nav = useNavigation<any>();
  const { data, setData, applyDefaults, loadDefaults } = useAssessmentForm();

  const [last, setLast] = useState((data as any).InspectorLastName ?? '');
  const [first, setFirst] = useState((data as any).InspectorFirstName ?? '');
  const [snum, setSnum] = useState((data as any).InspectorSNumber ?? '');
  const [proj, setProj] = useState((data as any).ProjectID ?? '');

  // bring in any saved defaults, if you want them to prefill
  useEffect(() => {
    // only hydrate once (no-op if nothing saved)
    loadDefaults?.().catch(() => {});
  }, [loadDefaults]);

  const sync = useCallback(() => {
    setData({
      InspectorLastName: last,
      InspectorFirstName: first,
      InspectorSNumber: snum,
      ProjectID: proj,
    } as any);
  }, [last, first, snum, proj, setData]);

  const saveDefaults = async () => {
    await applyDefaults?.({
      InspectorLastName: last,
      InspectorFirstName: first,
      InspectorSNumber: snum,
      ProjectID: proj,
    } as any);
    Alert.alert('Saved', 'These entries will be used as defaults for future reports.');
  };

  const next = () => {
    sync();
    nav.navigate('GeneralInfoPart3');
  };

  const back = () => {
    sync();
    nav.goBack();
  };

  return (
    <ScrollView style={S.wrap} contentContainerStyle={{ padding: 16 }}>
      <View style={{ alignItems: 'center', marginBottom: 12 }}>
        <Image source={ERIS} style={{ width: 96, height: 96, borderRadius: 16, resizeMode: 'contain' }} />
        <Text style={{ fontWeight: '700', marginTop: 8 }}>Inspector’s Name</Text>
      </View>

      <Text style={S.label}>Last Name *</Text>
      <TextInput style={S.input} value={last} onChangeText={setLast} onBlur={sync} placeholder="Last Name" />

      <Text style={S.label}>First Name *</Text>
      <TextInput style={S.input} value={first} onChangeText={setFirst} onBlur={sync} placeholder="First Name" />

      <Text style={S.label}>S Number *</Text>
      <TextInput
        style={S.input}
        value={snum}
        onChangeText={setSnum}
        onBlur={sync}
        placeholder="S Number"
        keyboardType="number-pad"
      />

      <Text style={S.label}>Project ID (10 digits)</Text>
      <TextInput
        style={S.input}
        value={proj}
        onChangeText={v => setProj(v.replace(/[^0-9]/g, '').slice(0, 10))}
        onBlur={sync}
        placeholder="Project ID"
        keyboardType="number-pad"
        maxLength={10}
      />

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={saveDefaults}>
        <Text style={S.btnGhostText}>* Save these entries for future reports</Text>
      </TouchableOpacity>

      <View style={{ height: 12 }} />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity style={[S.btn, S.btnGhost, { flex: 1, marginRight: 6 }]} onPress={back}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary, { flex: 1, marginLeft: 6 }]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff' },
  label: { fontSize: 12, color: '#6b7280', marginTop: 8 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 6,
    paddingHorizontal: 10, backgroundColor: '#fff',
  },
  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
});
