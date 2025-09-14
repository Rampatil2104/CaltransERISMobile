import React, { useMemo, useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

const OPTIONS = ['Slope failure', 'Rockfall', 'Flooding', 'Pavement distress', 'Sinkhole', 'Other'];

export default function IncidentType() {
  const navigation = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const initial = useMemo(() => new Set<string>(data.IncidentType ?? []), [data.IncidentType]);
  const [checked, setChecked] = useState<Set<string>>(initial);

  const toggle = (name: string) => {
    const next = new Set(checked);
    next.has(name) ? next.delete(name) : next.add(name);
    setChecked(next);
    setData({ IncidentType: Array.from(next) });
  };

  return (
    <View style={S.wrap}>
      <Text style={S.section}>Incident Type & Distribution</Text>
      {OPTIONS.map(opt => (
        <View key={opt} style={S.row}>
          <Text style={S.rowText}>{opt}</Text>
          <Switch value={checked.has(opt)} onValueChange={() => toggle(opt)} />
        </View>
      ))}

      <TouchableOpacity style={S.nextLink} onPress={() => navigation.navigate('HighwayStatus')}>
        <Text style={S.nextText}>Next: Highway Status</Text>
      </TouchableOpacity>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  section: { fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  rowText: { fontSize: 15 },
  nextLink: { marginTop: 16, alignItems: 'center' },
  nextText: { color: '#2563eb' },
});
