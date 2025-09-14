// src/features/assessment/screens/ReviewSubmit.tsx
import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../lib/api';

export default function ReviewSubmit({ navigation }: any) {
  const { data, reset } = useAssessmentForm();
  const qc = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        District: data.District ?? null,
        County: data.County ?? null,
        Route: data.Route ?? null,
        PostMile: Number(data.PostMile) || 0,
        Latitude: data.Latitude ?? null,
        Longitude: data.Longitude ?? null,
        Date: new Date(),                 // safe default
        DateIncidentReported: new Date(), // safe default
      };
      const res = await api.post('/AssessmentProfile', payload);
      return res.data; // { AssessmentID }
    },
    onSuccess: (r: any) => {
      qc.invalidateQueries({ queryKey: ['assessments'] });
      reset();
      navigation.navigate('Details', { id: r.AssessmentID });
    },
    onError: (e: any) => {
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to submit';
      Alert.alert('Error', msg);
    },
  });

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Review & Submit</Text>
      <Text>District: {data.District}</Text>
      <Text>County: {data.County}</Text>
      <Text>Route: {data.Route}</Text>
      <Text>Post Mile: {String(data.PostMile ?? '')}</Text>
      <Button
        title={createMutation.isPending ? 'Submitting…' : 'Submit'}
        onPress={() => createMutation.mutate()}
      />
    </View>
  );
}
