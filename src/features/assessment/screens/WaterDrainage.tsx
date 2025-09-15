import React, { useState } from 'react';
import { View, Text, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function WaterDrainage() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState({
    IsFlowingWater: !!(data as any).IsFlowingWater,
    DitchBlocked: !!(data as any).DitchBlocked,
    CulvertBlocked: !!(data as any).CulvertBlocked,
  });

  const toggle = (k: keyof typeof state) =>
    setState(p => ({ ...p, [k]: !p[k] }));

  const next = () => { setData(state); nav.navigate('Measurements'); };
  const back = () => { setData(state); nav.goBack(); };

  return (
    <View style={{ padding: 16, gap: 14 }}>
      <Text style={{ fontWeight: '700' }}>Water / Drainage</Text>

      <Row label="Flowing water" value={state.IsFlowingWater} onChange={() => toggle('IsFlowingWater')} />
      <Row label="Ditch blocked" value={state.DitchBlocked} onChange={() => toggle('DitchBlocked')} />
      <Row label="Culvert blocked" value={state.CulvertBlocked} onChange={() => toggle('CulvertBlocked')} />

      <Button title="Back" onPress={back} />
      <Button title="Next: Measurements" onPress={next} />
    </View>
  );
}

function Row({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );
}
