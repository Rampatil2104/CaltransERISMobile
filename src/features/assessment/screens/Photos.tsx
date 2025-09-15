import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

// Placeholder screen — hook up camera/gallery later.
export default function Photos() {
  const nav = useNavigation<any>();
  const { /* data, setData */ } = useAssessmentForm();

  const addPhoto = () => {
    Alert.alert('Photos', 'Photo capture/uploader not wired yet. You can add later.', [{ text: 'OK' }]);
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Photos</Text>
      <Text>Attach photos of the site, damage, traffic control, etc.</Text>

      <Button title="Add Photo (placeholder)" onPress={addPhoto} />

      <View style={{ height: 12 }} />
      <Button title="Next: Observations & Submit" onPress={() => nav.navigate('NotesSubmit')} />
    </View>
  );
}
