import React from 'react';
import { View, Text, TextInput, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function HighwayStatus() {
  const navigation = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  return (
    <View style={S.wrap}>
      <Text style={S.section}>Highway Status</Text>

      <Row label="Highway open">
        <Switch
          value={!!data.IsHighwayOpen}
          onValueChange={v => setData({ IsHighwayOpen: v })}
        />
      </Row>

      <Row label="Any lane closed">
        <Switch
          value={!!data.IsLaneClosed}
          onValueChange={v => setData({ IsLaneClosed: v })}
        />
      </Row>

      <Row label="Shoulder closed">
        <Switch
          value={!!data.IsShoulderClosed}
          onValueChange={v => setData({ IsShoulderClosed: v })}
        />
      </Row>

      <TextInput
        style={S.input}
        placeholder="Closed lanes (count)"
        keyboardType="numeric"
        value={data.ClosedLanes?.toString() ?? ''}
        onChangeText={v => setData({ ClosedLanes: Number(v) || 0 })}
      />

      <TextInput
        style={S.input}
        placeholder="Opened lanes (count)"
        keyboardType="numeric"
        value={data.OpenedLanesCount?.toString() ?? ''}
        onChangeText={v => setData({ OpenedLanesCount: Number(v) || 0 })}
      />

      <TouchableOpacity style={S.nextLink} onPress={() => navigation.navigate('ReviewSubmit')}>
        <Text style={S.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={S.row}>
      <Text style={S.rowText}>{label}</Text>
      {children}
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  section: { fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  rowText: { fontSize: 15 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 6, paddingHorizontal: 10, marginVertical: 6,
  },
  nextLink: { marginTop: 16, alignItems: 'center' },
  nextText: { color: '#2563eb' },
});
