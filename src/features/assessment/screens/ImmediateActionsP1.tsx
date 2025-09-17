// src/features/assessment/screens/ImmediateActionsP1.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, CheckRow } from '../components/ui';

type Actions1State = {
  OpenHighwayTraffic?: boolean;
  OpenHighwayShoulder?: boolean;
  CloseHighwayOne?: boolean;
  CloseHighwayBoth?: boolean;
  RemoveLandslideDebris?: boolean;
  PlaceKRailOrFence?: boolean;
  CoverSlopeWithPlastic?: boolean;
  DivertSurfaceRunoff?: boolean;
  RemoveCulvertBlockage?: boolean;
};

export default function ImmediateActionsP1() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState<Actions1State>({
    OpenHighwayTraffic: !!(data as any).OpenHighwayTraffic,
    OpenHighwayShoulder: !!(data as any).OpenHighwayShoulder,
    CloseHighwayOne: !!(data as any).CloseHighwayOne,
    CloseHighwayBoth: !!(data as any).CloseHighwayBoth,
    RemoveLandslideDebris: !!(data as any).RemoveLandslideDebris,
    PlaceKRailOrFence: !!(data as any).PlaceKRailOrFence,
    CoverSlopeWithPlastic: !!(data as any).CoverSlopeWithPlastic,
    DivertSurfaceRunoff: !!(data as any).DivertSurfaceRunoff,
    RemoveCulvertBlockage: !!(data as any).RemoveCulvertBlockage,
  });

  const toggle = (k: keyof Actions1State) =>
    setState((p) => ({ ...p, [k]: !p[k] }));

 const commit = () => setData({ ...data, ...state });

  const next = () => { commit(); nav.navigate('ImmediateActionsP2'); };
  const back = () => { commit(); nav.goBack(); };
  const addPhoto = () => { commit(); nav.navigate('Photos', { section: 'ImmediateActionsP1' }); };

  return (
    <View style={S.wrap}>
      <Section title="Recommended Immediate Actions — Part 1" />

      <CheckRow label="Open Highway Traffic" value={!!state.OpenHighwayTraffic} onChange={() => toggle('OpenHighwayTraffic')} />
      <CheckRow label="Open Highway Shoulder" value={!!state.OpenHighwayShoulder} onChange={() => toggle('OpenHighwayShoulder')} />

      <Text style={S.subhead}>Close Highway</Text>
      <CheckRow label="One direction" value={!!state.CloseHighwayOne} onChange={() => toggle('CloseHighwayOne')} />
      <CheckRow label="Both directions" value={!!state.CloseHighwayBoth} onChange={() => toggle('CloseHighwayBoth')} />

      <CheckRow label="Remove landslide debris from the highway" value={!!state.RemoveLandslideDebris} onChange={() => toggle('RemoveLandslideDebris')} />
      <CheckRow label="Place K-rail or fence" value={!!state.PlaceKRailOrFence} onChange={() => toggle('PlaceKRailOrFence')} />
      <CheckRow label="Cover slope with plastic" value={!!state.CoverSlopeWithPlastic} onChange={() => toggle('CoverSlopeWithPlastic')} />
      <CheckRow label="Divert surface water runoff" value={!!state.DivertSurfaceRunoff} onChange={() => toggle('DivertSurfaceRunoff')} />
      <CheckRow label="Remove culvert blockage" value={!!state.RemoveCulvertBlockage} onChange={() => toggle('RemoveCulvertBlockage')} />

      <TouchableOpacity style={S.btnGhost} onPress={addPhoto}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back}><Text>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}><Text style={S.btnPrimaryText}>Next</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  subhead: { marginTop: 8, marginBottom: 4, fontWeight: '600', color: '#374151' },
  rowBtns: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: { flex: 1, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  btnPrimary: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
  btnGhost: { marginTop: 12, height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  btnGhostText: { fontWeight: '600' },
});
