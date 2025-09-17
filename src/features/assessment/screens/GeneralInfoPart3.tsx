// src/features/assessment/screens/GeneralInfoPart3.tsx
import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

const ERIS = require('../../../assets/ERIS.jpg');

export default function GeneralInfoPart3() {
  const nav = useNavigation<any>();
  const { data, setData, applyDefaults } = useAssessmentForm();

  const [lastName, setLastName]     = useState((data as any).DistrictContactLastName ?? '');
  const [firstName, setFirstName]   = useState((data as any).DistrictContactFirstName ?? '');
  const [sNumber, setSNumber]       = useState((data as any).DistrictContactSNumber ?? '');
  const [phone, setPhone]           = useState((data as any).DistrictContactPhone ?? '');
  const [cellPhone, setCellPhone]   = useState((data as any).DistrictContactCellPhone ?? '');

  const sync = useCallback(() => {
    setData({
      DistrictContactLastName: lastName,
      DistrictContactFirstName: firstName,
      DistrictContactSNumber: sNumber,
      DistrictContactPhone: phone,
      DistrictContactCellPhone: cellPhone,
    });
  }, [lastName, firstName, sNumber, phone, cellPhone, setData]);

  const saveDefaults = async () => {
    await applyDefaults({
      DistrictContactLastName: lastName,
      DistrictContactFirstName: firstName,
      DistrictContactSNumber: sNumber,
      DistrictContactPhone: phone,
      DistrictContactCellPhone: cellPhone,
    });
  };

  return (
    <View style={S.wrap}>
      <Image source={ERIS} style={S.logo} />
      <Text style={S.title}>District Contact</Text>

      <TextInput
        style={S.input}
        placeholder="Last Name *"
        value={lastName}
        onChangeText={setLastName}
        onBlur={sync}
      />
      <TextInput
        style={S.input}
        placeholder="First Name *"
        value={firstName}
        onChangeText={setFirstName}
        onBlur={sync}
      />
      <TextInput
        style={S.input}
        placeholder="S Number *"
        value={sNumber}
        onChangeText={setSNumber}
        onBlur={sync}
      />
      <TextInput
        style={S.input}
        placeholder="Phone *"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        onBlur={sync}
      />
      <TextInput
        style={S.input}
        placeholder="Cell Phone *"
        keyboardType="phone-pad"
        value={cellPhone}
        onChangeText={setCellPhone}
        onBlur={sync}
      />

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={saveDefaults}>
        <Text style={S.btnGhostText}>* Save these entries for future reports</Text>
      </TouchableOpacity>

      <View style={S.footer}>
        <TouchableOpacity style={[S.btn, S.btnGhost, S.btnHalf]} onPress={() => { sync(); nav.goBack(); }}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[S.btn, S.btnPrimary, S.btnHalf]}
          onPress={() => { sync(); nav.navigate('IncidentType'); }}
        >
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  logo: { width: 72, height: 72, alignSelf: 'center', marginTop: 8, borderRadius: 12, resizeMode: 'contain' },
  title: { textAlign: 'center', fontWeight: '700', marginVertical: 10 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 6, paddingHorizontal: 10, backgroundColor: '#fff', marginVertical: 6,
  },
  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
  footer: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btnHalf: { flex: 1 },
});
