import React, { useState } from 'react';
import { View, Text, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function VegetationWaterContent() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState({
    VegetationOnSlope: !!(data as any).VegetationOnSlope,
    IsDry: !!(data as any).IsDry,
    IsMoist: !!(data as any).IsMoist,
    IsWet: !!(data as any).IsWet,
  });

  const toggle = (k: keyof typeof state) =>
    setState(p => ({ ...p, [k]: !p[k] }));

  const next = () => { setData(state); nav.navigate('WaterDrainage'); };
  const back = () => { setData(state); nav.goBack(); };

  return (
    <View style={{ padding: 16, gap: 14 }}>
      <Text style={{ fontWeight: '700' }}>Vegetation / Water Content</Text>

      <Row label="Vegetation on slope" value={state.VegetationOnSlope} onChange={() => toggle('VegetationOnSlope')} />
      <Row label="Dry" value={state.IsDry} onChange={() => toggle('IsDry')} />
      <Row label="Moist" value={state.IsMoist} onChange={() => toggle('IsMoist')} />
      <Row label="Wet" value={state.IsWet} onChange={() => toggle('IsWet')} />

      <Button title="Back" onPress={back} />
      <Button title="Next: Water / Drainage" onPress={next} />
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
