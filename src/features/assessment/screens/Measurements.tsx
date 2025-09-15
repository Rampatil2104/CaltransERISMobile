import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function Measurements() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [length, setLength] = useState(
    String(((data as any).RoadwayEncroachedLength ?? ''))
  );
  const [width, setWidth] = useState(
    String(((data as any).RoadwayEncroachedWidth ?? ''))
  );

  const next = () => {
    setData({
      RoadwayEncroachedLength: Number(length) || 0,
      RoadwayEncroachedWidth: Number(width) || 0,
    });
    nav.navigate('ImmediateActionsP1');
  };

  const back = () => {
    setData({
      RoadwayEncroachedLength: Number(length) || 0,
      RoadwayEncroachedWidth: Number(width) || 0,
    });
    nav.goBack();
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Roadway Encroached</Text>

      <Text>Length (ft)</Text>
      <TextInput
        value={length}
        onChangeText={setLength}
        keyboardType="numeric"
        style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8 }}
      />

      <Text>Width (ft)</Text>
      <TextInput
        value={width}
        onChangeText={setWidth}
        keyboardType="numeric"
        style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8 }}
      />

      <View style={{ height: 8 }} />
      <Button title="Back" onPress={back} />
      <Button title="Next: Immediate Actions P1" onPress={next} />
    </View>
  );
}
