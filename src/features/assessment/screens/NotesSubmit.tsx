import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import { api } from '../../../lib/api';

export default function NotesSubmit() {
  const nav = useNavigation<any>();
  const qc = useQueryClient();
  const { data, setData, reset, clearDraft, saveDraftNow } = useAssessmentForm();
  const [notes, setNotes] = useState<string>(data.Observations ?? '');

  const create = useMutation({
    mutationFn: async () => {
      const profile = {
        District: data.District,
        County: data.County,
        Route: data.Route,
        PostMile: Number(data.PostMile) || 0,
        Latitude: data.Latitude,
        Longitude: data.Longitude,
      };

      const details: any = {
        // Highway
        IsHighwayOpen: !!data.IsHighwayOpen,
        IsLaneClosed: !!data.IsLaneClosed,
        IsShoulderClosed: !!data.IsShoulderClosed,
        ClosedLanes: Number(data.ClosedLanes) || 0,
        OpenedLanesCount: Number(data.OpenedLanesCount) || 0,
        // Types
        IncidentType: data.IncidentType ?? [],
        // Pavement/Ground
        PavementDistress: !!(data as any).PavementDistress,
        GroundCracks: !!(data as any).GroundCracks,
        Sinkhole: !!(data as any).Sinkhole,
        ShoulderDamage: !!(data as any).ShoulderDamage,
        // Material
        Material_Rock: !!(data as any).Material_Rock,
        Material_Soil: !!(data as any).Material_Soil,
        Material_Debris: !!(data as any).Material_Debris,
        // Vegetation/Water
        VegetationOnSlope: !!(data as any).VegetationOnSlope,
        IsDry: !!(data as any).IsDry,
        IsMoist: !!(data as any).IsMoist,
        IsWet: !!(data as any).IsWet,
        // Water/Drainage
        IsFlowingWater: !!(data as any).IsFlowingWater,
        DitchBlocked: !!(data as any).DitchBlocked,
        CulvertBlocked: !!(data as any).CulvertBlocked,
        // Measurements
        RoadwayEncroachedLength: Number((data as any).RoadwayEncroachedLength) || 0,
        RoadwayEncroachedWidth: Number((data as any).RoadwayEncroachedWidth) || 0,
        // Immediate Actions
        IA_CloseLane: !!(data as any).IA_CloseLane,
        IA_CloseShoulder: !!(data as any).IA_CloseShoulder,
        IA_TrafficControl: !!(data as any).IA_TrafficControl,
        IA_Signage: !!(data as any).IA_Signage,
        IA_ClearDebris: !!(data as any).IA_ClearDebris,
        IA_TempShoring: !!(data as any).IA_TempShoring,
        IA_Sandbags: !!(data as any).IA_Sandbags,
        IA_TempDrainage: !!(data as any).IA_TempDrainage,
        // Follow-up
        FU_DesignRepair: !!(data as any).FU_DesignRepair,
        FU_LabTesting: !!(data as any).FU_LabTesting,
        FU_EnvReview: !!(data as any).FU_EnvReview,
        FU_NotifyGeotech: !!(data as any).FU_NotifyGeotech,
        FU_Survey: !!(data as any).FU_Survey,
        FU_VegetationMgmt: !!(data as any).FU_VegetationMgmt,
        FU_CulvertClean: !!(data as any).FU_CulvertClean,
        FU_Monitor: !!(data as any).FU_Monitor,
        // Notes
        Observations: notes?.trim() || undefined,
      };

      // convenience combined create (server upserts details too)
      const res = await api.post('/AssessmentProfile', { ...profile, ...details });
      return res.data.AssessmentID as number;
    },
    onSuccess: async (id: number) => {
      await saveDraftNow(); // optional safety
      await clearDraft();
      reset();
      qc.invalidateQueries({ queryKey: ['assessments'] });
      nav.navigate('Details', { id });
    },
    onError: (e: any) => {
      Alert.alert('Error', e?.response?.data?.message || e?.message || 'Submit failed');
    },
  });

  const goBack = () => {
    setData({ Observations: notes });
    nav.goBack();
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontWeight: '700' }}>Observations & Notes</Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Add notes…"
        multiline
        style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, minHeight: 160 }}
      />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}><Button title="Back" onPress={goBack} /></View>
        <View style={{ flex: 1 }}>
          <Button
            title={create.isPending ? 'Submitting…' : 'Submit'}
            onPress={() => create.mutate()}
          />
        </View>
      </View>
    </View>
  );
}
