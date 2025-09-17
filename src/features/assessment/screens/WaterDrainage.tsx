// src/features/assessment/screens/WaterDrainage.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, CheckRow } from '../components/ui';

// Local type only for this screen
type DrainageState = {
  CloggedInlet: boolean;
  CompromisedDrains: boolean;
  SurfaceRunoff: boolean;
  TorrentSurgeFlood: boolean;
  ImpactedAdjacentUtilities: boolean;
  ImpactedAdjacentProperties: boolean;
  ImpactedAdjacentStructures: boolean;
};

export default function WaterDrainage() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState<DrainageState>({
    CloggedInlet: !!(data as any).CloggedInlet,
    CompromisedDrains: !!(data as any).CompromisedDrains,
    SurfaceRunoff: !!(data as any).SurfaceRunoff,
    TorrentSurgeFlood: !!(data as any).TorrentSurgeFlood,
    ImpactedAdjacentUtilities: !!(data as any).ImpactedAdjacentUtilities,
    ImpactedAdjacentProperties: !!(data as any).ImpactedAdjacentProperties,
    ImpactedAdjacentStructures: !!(data as any).ImpactedAdjacentStructures,
  });

  const toggle = (k: keyof DrainageState) =>
    setState(prev => ({ ...prev, [k]: !prev[k] }));

  // IMPORTANT: functional set so types always align with context value
const commit = () => setData({ ...data, ...state });

  const next = () => { commit(); nav.navigate('Measurements'); };
  const back = () => { commit(); nav.goBack(); };
  const addPhoto = () => { commit(); nav.navigate('Photos', { section: 'WaterDrainage' }); };

  return (
    <View style={S.wrap}>
      <Section title="Water / Drainage" />

      <CheckRow label="Clogged inlet" value={state.CloggedInlet} onChange={() => toggle('CloggedInlet')} />
      <CheckRow label="Compromised drains" value={state.CompromisedDrains} onChange={() => toggle('CompromisedDrains')} />
      <CheckRow label="Surface runoff" value={state.SurfaceRunoff} onChange={() => toggle('SurfaceRunoff')} />
      <CheckRow label="Torrent / Surge / Flood" value={state.TorrentSurgeFlood} onChange={() => toggle('TorrentSurgeFlood')} />

      <Text style={S.subhead}>Impacted / May be impacted</Text>
      <CheckRow label="Adjacent utilities" value={state.ImpactedAdjacentUtilities} onChange={() => toggle('ImpactedAdjacentUtilities')} />
      <CheckRow label="Adjacent properties" value={state.ImpactedAdjacentProperties} onChange={() => toggle('ImpactedAdjacentProperties')} />
      <CheckRow label="Adjacent structures" value={state.ImpactedAdjacentStructures} onChange={() => toggle('ImpactedAdjacentStructures')} />

      <TouchableOpacity style={S.btnGhost} onPress={addPhoto}><Text style={S.btnGhostText}>ADD PHOTO</Text></TouchableOpacity>

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back}><Text>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}><Text style={S.btnPrimaryText}>Next</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  subhead: { marginTop: 12, marginBottom: 4, fontWeight: '600', color: '#374151' },
  rowBtns: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: { flex: 1, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  btnPrimary: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
  btnGhost: { marginTop: 12, height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  btnGhostText: { fontWeight: '600' },
});
