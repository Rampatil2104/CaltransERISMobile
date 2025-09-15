import React, { useState } from 'react';
import { View, Text, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

const ITEMS = [
  ['IA_ClearDebris', 'Clear debris'],
  ['IA_TempShoring', 'Temporary shoring'],
  ['IA_Sandbags', 'Sandbags'],
  ['IA_TempDrainage', 'Temporary drainage fix'],
] as const;

export default function ImmediateActionsP2() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState<Record<string, boolean>>(() => {
    const s: Record<string, boolean> = {};
    ITEMS.forEach(([k]) => (s[k] = !!(data as any)[k]));
    return s;
  });

  const toggle = (k: string) => setState(p => ({ ...p, [k]: !p[k] }));

  const next = () => { setData(state); nav.navigate('FollowUpActionsP1'); };
  const back = () => { setData(state); nav.goBack(); };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Recommended Immediate Actions (P2)</Text>

      {ITEMS.map(([k, label]) => (
        <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text>{label}</Text>
          <Switch value={!!state[k]} onValueChange={() => toggle(k)} />
        </View>
      ))}

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
        <View style={{ flex: 1 }}><Button title="Back" onPress={back} /></View>
        <View style={{ flex: 1 }}><Button title="Next: Follow-up (P1)" onPress={next} /></View>
      </View>
    </View>
  );
}
