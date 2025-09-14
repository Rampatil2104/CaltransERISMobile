import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../lib/api';

export default function CreateAssessment({ navigation }: any) {
  const qc = useQueryClient();
  const [district, setDistrict] = useState('03');
  const [county, setCounty] = useState('Sacramento');
  const [route, setRoute] = useState('I-5');
  const [postMile, setPostMile] = useState('100');

  const createMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        Date: new Date(),
        District: district,
        County: county,
        Route: route,
        PostMile: Number(postMile),
        DateIncidentReported: new Date()
      };
      const res = await api.post('/AssessmentProfile', payload);
      return res.data;
    },
    onSuccess: (data:any) => {
      qc.invalidateQueries({ queryKey: ['assessments'] });
      navigation.replace('Details', { id: data.AssessmentID });
    },
    onError: (e:any) => Alert.alert('Error', e.message || 'Failed to create'),
  });

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <TextInput placeholder="District" value={district} onChangeText={setDistrict} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      <TextInput placeholder="County" value={county} onChangeText={setCounty} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      <TextInput placeholder="Route" value={route} onChangeText={setRoute} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      <TextInput placeholder="Post Mile" value={postMile} onChangeText={setPostMile} keyboardType="numeric" style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      <Button title={createMutation.isPending ? 'Saving…' : 'Save'} onPress={() => createMutation.mutate()} />
    </View>
  );
}
