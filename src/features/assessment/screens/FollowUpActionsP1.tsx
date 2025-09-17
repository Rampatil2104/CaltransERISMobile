import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, CheckRow, NumberField } from '../components/ui';

/** Local state for Follow-up Actions (Part 1) */
type FollowUpP1State = {
  OpenHighwayTrafficFU?: boolean;
  OpenHighwayShoulderFU?: boolean;
  DewaterWithHorizontalDrainsFU?: boolean;
  ConstructTemporaryShoringFU?: boolean;
  ButtressToeFU?: boolean;
  PlaceRockSlopeProtectionFU?: boolean;
  RoutineVisualMonitorFU?: boolean;
  ReconstructSlopeOriginalFU?: boolean;

  /** The single integer field shown in the PDF (right side). */
  FollowUpCount?: number; // keep undefined so the input starts blank (no “0”)
};

export default function FollowUpActionsP1() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  // Seed from context; keep numbers undefined when empty so the UI isn’t prefilled with 0
  const [state, setState] = useState<FollowUpP1State>({
    OpenHighwayTrafficFU: !!(data as any).OpenHighwayTrafficFU,
    OpenHighwayShoulderFU: !!(data as any).OpenHighwayShoulderFU,
    DewaterWithHorizontalDrainsFU: !!(data as any).DewaterWithHorizontalDrainsFU,
    ConstructTemporaryShoringFU: !!(data as any).ConstructTemporaryShoringFU,
    ButtressToeFU: !!(data as any).ButtressToeFU,
    PlaceRockSlopeProtectionFU: !!(data as any).PlaceRockSlopeProtectionFU,
    RoutineVisualMonitorFU: !!(data as any).RoutineVisualMonitorFU,
    ReconstructSlopeOriginalFU: !!(data as any).ReconstructSlopeOriginalFU,
    FollowUpCount:
      (data as any).FollowUpCount === 0 || (data as any).FollowUpCount
        ? Number((data as any).FollowUpCount)
        : undefined,
  });

  const toggle = (k: keyof FollowUpP1State) =>
    setState(prev => ({ ...prev, [k]: !prev[k] } as FollowUpP1State));
  const setNum = (k: keyof FollowUpP1State) => (n: number) =>
    setState(prev => ({ ...prev, [k]: Number.isFinite(n) ? n : undefined }));

  // Use functional setter so types always line up with the latest context value
   const commit = () => setData({ ...data, ...state });

  const next = () => {
    commit();
    nav.navigate('FollowUpActionsP2'); // part 2
  };

  const back = () => {
    commit();
    nav.goBack();
  };

  const addPhoto = () => {
    commit();
    nav.navigate('Photos', { section: 'FollowUpActionsP1' });
  };

  return (
    <View style={S.wrap}>
      <Section title="Recommended Follow-up Actions (P1)" />

      <View style={{ gap: 8 }}>
        <CheckRow label="Open Highway Traffic" value={!!state.OpenHighwayTrafficFU} onChange={() => toggle('OpenHighwayTrafficFU')} />
        <CheckRow label="Open Highway Shoulder" value={!!state.OpenHighwayShoulderFU} onChange={() => toggle('OpenHighwayShoulderFU')} />
        <CheckRow label="Dewater with Horizontal Drains" value={!!state.DewaterWithHorizontalDrainsFU} onChange={() => toggle('DewaterWithHorizontalDrainsFU')} />
        <CheckRow label="Construct Temporary Shoring" value={!!state.ConstructTemporaryShoringFU} onChange={() => toggle('ConstructTemporaryShoringFU')} />
        <CheckRow label="Buttress Toe of Landslide" value={!!state.ButtressToeFU} onChange={() => toggle('ButtressToeFU')} />
        <CheckRow label="Place Rock Slope Protection (ref. Manual)" value={!!state.PlaceRockSlopeProtectionFU} onChange={() => toggle('PlaceRockSlopeProtectionFU')} />
        <CheckRow label="Routine Visual Monitor" value={!!state.RoutineVisualMonitorFU} onChange={() => toggle('RoutineVisualMonitorFU')} />
        <CheckRow label="Reconstruct Slope to Original Condition" value={!!state.ReconstructSlopeOriginalFU} onChange={() => toggle('ReconstructSlopeOriginalFU')} />
      </View>

      {/* The single integer field from the spec (the little box on the right). */}
      <View style={{ marginTop: 10 }}>
       <NumberField
  label="Follow-up count"
  value={state.FollowUpCount as number | undefined}
  onChange={v => setNum('FollowUpCount')(Number(v))}
/>
      </View>

      <TouchableOpacity style={S.btnGhost} onPress={addPhoto}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back}><Text>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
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
  btnGhost: { marginTop: 12, height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  btnGhostText: { fontWeight: '600' },
});
