import React, { useState } from 'react';
import { View, Text, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function PavementGroundStatus() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState({
    PavementDistress: !!(data as any).PavementDistress,
    GroundCracks: !!(data as any).GroundCracks,
    Sinkhole: !!(data as any).Sinkhole,
    ShoulderDamage: !!(data as any).ShoulderDamage,
  });

  const toggle = (k: keyof typeof state) =>
    setState(prev => ({ ...prev, [k]: !prev[k] }));

  const next = () => {
    setData(state);
    nav.navigate('Material');
  };

  const back = () => {
    setData(state);
    nav.goBack();
  };

  return (
    <View style={{ padding: 16, gap: 14 }}>
      <Text style={{ fontWeight: '700' }}>Pavement / Ground Status</Text>

      <Row label="Pavement distress" value={state.PavementDistress} onChange={() => toggle('PavementDistress')} />
      <Row label="Ground cracks" value={state.GroundCracks} onChange={() => toggle('GroundCracks')} />
      <Row label="Sinkhole" value={state.Sinkhole} onChange={() => toggle('Sinkhole')} />
      <Row label="Shoulder damage" value={state.ShoulderDamage} onChange={() => toggle('ShoulderDamage')} />

      <Button title="Back" onPress={back} />
      <Button title="Next: Material" onPress={next} />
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
