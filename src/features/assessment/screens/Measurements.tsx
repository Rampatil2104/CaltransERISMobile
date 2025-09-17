import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, NumberField } from '../components/ui';

type MeasureState = {
  SlopeHeightFt?: number;           // H
  OriginalSlopeDegA?: number;       // a
  LandslideWidthFt?: number;        // Wd
  LandslideLengthFt?: number;       // Ld
  MainScarpHeightFt?: number;       // Hs
  LandslideSlopeDegB?: number;      // B
  RoadwayEncroachedLength?: number; // Lr
  RoadwayEncroachedWidth?: number;  // Wr
};

export default function Measurements() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  // seed from context (default 0)
  const [state, setState] = useState<MeasureState>({
    SlopeHeightFt: Number((data as any).SlopeHeightFt ?? 0),
    OriginalSlopeDegA: Number((data as any).OriginalSlopeDegA ?? 0),
    LandslideWidthFt: Number((data as any).LandslideWidthFt ?? 0),
    LandslideLengthFt: Number((data as any).LandslideLengthFt ?? 0),
    MainScarpHeightFt: Number((data as any).MainScarpHeightFt ?? 0),
    LandslideSlopeDegB: Number((data as any).LandslideSlopeDegB ?? 0),
    RoadwayEncroachedLength: Number((data as any).RoadwayEncroachedLength ?? 0),
    RoadwayEncroachedWidth: Number((data as any).RoadwayEncroachedWidth ?? 0),
  });

  const setNum = (k: keyof MeasureState) => (n: number) =>
    setState(prev => ({ ...prev, [k]: n }));

  // keep context in sync right before nav
 const commit = () => setData({ ...data, ...state });

  const addPhoto = () => {
    commit();
    nav.navigate('Photos', { section: 'Measurements' });
  };
  const back = () => { commit(); nav.goBack(); };
  const next = () => { commit(); nav.navigate('ImmediateActionsP1'); };

  return (
    <View style={S.wrap}>
      <Section title="Measurements" />

      <NumberField label="Slope Height (H)"              suffix="ft"  value={state.SlopeHeightFt!}           onChange={setNum('SlopeHeightFt')} />
      <NumberField label="Original Slope (a)"            suffix="deg" value={state.OriginalSlopeDegA!}       onChange={setNum('OriginalSlopeDegA')} />
      <NumberField label="Landslide Width (Wd)"          suffix="ft"  value={state.LandslideWidthFt!}        onChange={setNum('LandslideWidthFt')} />
      <NumberField label="Landslide Length (Ld)"         suffix="ft"  value={state.LandslideLengthFt!}       onChange={setNum('LandslideLengthFt')} />
      <NumberField label="Main Scarp Height (Hs)"        suffix="ft"  value={state.MainScarpHeightFt!}       onChange={setNum('MainScarpHeightFt')} />
      <NumberField label="Landslide Slope (B)"           suffix="deg" value={state.LandslideSlopeDegB!}      onChange={setNum('LandslideSlopeDegB')} />
      <NumberField label="Length of Roadway Encroached (Lr)" suffix="ft" value={state.RoadwayEncroachedLength!} onChange={setNum('RoadwayEncroachedLength')} />
      <NumberField label="Width of Roadway Encroached (Wr)"  suffix="ft" value={state.RoadwayEncroachedWidth!}  onChange={setNum('RoadwayEncroachedWidth')} />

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
