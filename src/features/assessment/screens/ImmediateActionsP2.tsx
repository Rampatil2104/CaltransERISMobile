// src/features/assessment/screens/ImmediateActionsP2.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, CheckRow } from '../components/ui';

type Actions2State = {
  DewaterWithPumpTrench?: boolean;
  DewaterWithHorizontalDrains?: boolean;
  ConstructTemporaryShoring?: boolean;
  ButtressToeOfLandslide?: boolean;
  PlaceRockSlopeProtection?: boolean;
  RoutineVisualMonitor?: boolean;
  ReconstructSlopeOriginal?: boolean;
  ReconstructSlopeGeosynthetics?: boolean;
};

export default function ImmediateActionsP2() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState<Actions2State>({
    DewaterWithPumpTrench: !!(data as any).DewaterWithPumpTrench,
    DewaterWithHorizontalDrains: !!(data as any).DewaterWithHorizontalDrains,
    ConstructTemporaryShoring: !!(data as any).ConstructTemporaryShoring,
    ButtressToeOfLandslide: !!(data as any).ButtressToeOfLandslide,
    PlaceRockSlopeProtection: !!(data as any).PlaceRockSlopeProtection,
    RoutineVisualMonitor: !!(data as any).RoutineVisualMonitor,
    ReconstructSlopeOriginal: !!(data as any).ReconstructSlopeOriginal,
    ReconstructSlopeGeosynthetics: !!(data as any).ReconstructSlopeGeosynthetics,
  });

  const toggle = (k: keyof Actions2State) =>
    setState(prev => ({ ...prev, [k]: !prev[k] }));

   const commit = () => setData({ ...data, ...state });

  const next = () => { commit(); nav.navigate('FollowUpActionsP1'); };
  const back = () => { commit(); nav.goBack(); };

  return (
    <View style={S.wrap}>
      <Section title="Recommended Immediate Actions — Part 2" />

      <CheckRow label="Dewater with Pump, Trench, etc." value={!!state.DewaterWithPumpTrench} onChange={() => toggle('DewaterWithPumpTrench')} />
      <CheckRow label="Dewater with Horizontal Drains" value={!!state.DewaterWithHorizontalDrains} onChange={() => toggle('DewaterWithHorizontalDrains')} />
      <CheckRow label="Construct Temporary Shoring" value={!!state.ConstructTemporaryShoring} onChange={() => toggle('ConstructTemporaryShoring')} />
      <CheckRow label="Buttress Toe of Landslide" value={!!state.ButtressToeOfLandslide} onChange={() => toggle('ButtressToeOfLandslide')} />
      <CheckRow label="Place Rock Slope Protection (ref. Manual)" value={!!state.PlaceRockSlopeProtection} onChange={() => toggle('PlaceRockSlopeProtection')} />
      <CheckRow label="Routine Visual Monitor" value={!!state.RoutineVisualMonitor} onChange={() => toggle('RoutineVisualMonitor')} />
      <CheckRow label="Reconstruct Slope to Original Condition" value={!!state.ReconstructSlopeOriginal} onChange={() => toggle('ReconstructSlopeOriginal')} />
      <CheckRow label="Reconstruct Slope with Geosynthetics" value={!!state.ReconstructSlopeGeosynthetics} onChange={() => toggle('ReconstructSlopeGeosynthetics')} />

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back}><Text>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}><Text style={S.btnPrimaryText}>Next</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  rowBtns: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: { flex: 1, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  btnPrimary: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
});
