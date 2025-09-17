import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { api } from '../../../lib/api';

export default function ReviewSubmit({ navigation }: any) {
  const qc = useQueryClient();
  const { data, reset, clearDraft } = useAssessmentForm();

  //            ⬇️ result type | error type | variables type
  const createMutation = useMutation<number, Error, void>({
    mutationFn: async (): Promise<number> => {
      const profile = {
        District: data.District ?? '',
        County: data.County ?? '',
        Route: data.Route ?? '',
        PostMile: Number(data.PostMile) || 0,
        Latitude: data.Latitude ?? null,
        Longitude: data.Longitude ?? null,
        Date: data.Date,
        DateIncidentReported: (data as any).DateIncidentReported,
        RecorderName: (data as any).RecorderName ?? '',
      };

      const r1 = await api.post('/AssessmentProfile', profile);
      const id: number = r1.data.AssessmentID;

      const details: any = {
        IsHighwayOpen: !!data.IsHighwayOpen,
        IsLaneClosed: !!data.IsLaneClosed,
        IsShoulderClosed: !!data.IsShoulderClosed,
        ClosedLanes: Number(data.ClosedLanes) || 0,
        RoadwayEncroachedLength: Number((data as any).RoadwayEncroachedLength) || 0,
        RoadwayEncroachedWidth: Number((data as any).RoadwayEncroachedWidth) || 0,
        Observations: data.Observations ?? '',
      };
      await api.post(`/AssessmentProfile/${id}/details`, details);

      return id;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['assessments'] });
      reset();
      await clearDraft();
      Alert.alert('Saved', 'Assessment created.');
      navigation.navigate('Home');
    },
    onError: (e) => {
      Alert.alert('Error', e.message || 'Unknown error');
    },
  });

  return (
    <View style={S.wrap}>
      <Text style={S.title}>Review & Submit</Text>

      <TouchableOpacity
        style={S.btn}
        onPress={() => createMutation.mutate()}
        disabled={createMutation.isPending}
      >
        {createMutation.isPending ? (
          <ActivityIndicator />
        ) : (
          <Text style={S.btnText}>Submit</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontWeight: '700', marginBottom: 12 },
  btn: { height: 44, backgroundColor: '#2563eb', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: '600' },
});
