import React, { useState } from 'react';
import { View, Text, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

// simple checkboxes mapped into a string[] in context
const OPTIONS = ['Soil', 'Rock', 'Debris', 'Asphalt', 'Concrete'] as const;
type Opt = typeof OPTIONS[number];

export default function Material() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const initialSet = new Set<string>(((data as any).MaterialList ?? []) as string[]);
  const [selected, setSelected] = useState<Set<string>>(initialSet);

  const toggle = (name: Opt) => {
    const s = new Set(selected);
    s.has(name) ? s.delete(name) : s.add(name);
    setSelected(s);
  };

  const next = () => {
    setData({ MaterialList: Array.from(selected) }); // stored only in client for now
    nav.navigate('VegetationWaterContent');
  };

  const back = () => {
    setData({ MaterialList: Array.from(selected) });
    nav.goBack();
  };

  return (
    <View style={{ padding: 16, gap: 14 }}>
      <Text style={{ fontWeight: '700' }}>Material</Text>

      {OPTIONS.map(opt => (
        <Row
          key={opt}
          label={opt}
          value={selected.has(opt)}
          onChange={() => toggle(opt)}
        />
      ))}

      <Button title="Back" onPress={back} />
      <Button title="Next: Vegetation / Water" onPress={next} />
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
