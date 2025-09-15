import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../lib/api';

export default function ReviewSubmit({ navigation }: any) {
  const { data, reset, clearDraft } = useAssessmentForm();
  const qc = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        // profile basics
        District: data.District,
        County: data.County,
        Route: data.Route,
        PostMile: Number(data.PostMile) || 0,
        Latitude: data.Latitude,
        Longitude: data.Longitude,
        // NEW
  Date: data.Date, // optional – server will fall back to NOW()
  DateIncidentReported: data.DateIncidentReported,
  RecorderName: data.RecorderName,
        // details
        IncidentType: data.IncidentType || [],
        IsHighwayOpen: !!data.IsHighwayOpen,
        IsLaneClosed: !!data.IsLaneClosed,
        IsShoulderClosed: !!data.IsShoulderClosed,
        ClosedLanes: typeof data.ClosedLanes === 'number' ? data.ClosedLanes : Number(data.ClosedLanes) || 0,
        OpenedLanesCount: typeof data.OpenedLanesCount === 'number' ? data.OpenedLanesCount : Number(data.OpenedLanesCount) || 0,
        Observations: data.Observations || null,
      };
      const res = await api.post('/AssessmentProfile', payload);
      return res.data; // { AssessmentID }
    },
    onSuccess: async (r:any) => {
      qc.invalidateQueries({ queryKey: ['assessments'] });
      await clearDraft().catch(() => {});
      reset();
      navigation.navigate('Details', { id: r.AssessmentID });
    },
    onError: (e:any) => Alert.alert('Error', e.message || 'Failed to submit'),
  });

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Review & Submit</Text>
      <Text>District: {data.District}</Text>
      <Text>County: {data.County}</Text>
      <Text>Route: {data.Route}</Text>
      <Text>Post Mile: {String(data.PostMile ?? '')}</Text>
      {data.Latitude && data.Longitude ? <Text>GPS: {data.Latitude}, {data.Longitude}</Text> : null}
      <Button title={createMutation.isPending ? 'Submitting…' : 'Submit'} onPress={() => createMutation.mutate()} />
    </View>
  );
}
