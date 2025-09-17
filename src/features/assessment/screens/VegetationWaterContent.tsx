// src/features/assessment/screens/VegetationWaterContent.tsx
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function VegetationWaterContent() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  // Coverage % (strings in inputs -> numbers on save)
  const [trees, setTrees] = useState(String((data as any).TreesCoveragePct ?? ''));
  const [shrubs, setShrubs] = useState(String((data as any).ShrubsCoveragePct ?? ''));
  const [ground, setGround] = useState(String((data as any).GroundcoverCoveragePct ?? ''));

  // Water/condition flags (checkboxes)
  const [isDry, setIsDry] = useState(Boolean((data as any).IsDry));
  const [isMoist, setIsMoist] = useState(Boolean((data as any).IsMoist));
  const [isWet, setIsWet] = useState(Boolean((data as any).IsWet));
  const [isFlowing, setIsFlowing] = useState(Boolean((data as any).IsFlowingWater));
  const [isSeep, setIsSeep] = useState(Boolean((data as any).IsSeep));
  const [isSpring, setIsSpring] = useState(Boolean((data as any).IsSpring));

  const toNum = (v: string) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  const persist = () =>
    setData({
        ...data, 
      TreesCoveragePct: toNum(trees),
    ShrubsCoveragePct: toNum(shrubs),
    GroundcoverCoveragePct: toNum(ground),
    IsDry: isDry,
    IsMoist: isMoist,
    IsWet: isWet,
    IsFlowingWater: isFlowing,
    IsSeep: isSeep,
    IsSpring: isSpring,
    });

  const next = () => {
    persist();
    nav.navigate('WaterDrainage');
  };

  const back = () => {
    persist();
    nav.goBack();
  };

  const addPhoto = () => nav.navigate('Photos', { from: 'VegetationWaterContent' });

  return (
    <ScrollView style={S.wrap} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={S.section}>Vegetation on Slope / Water Content</Text>

      {/* Coverage rows */}
      <Row>
        <Text style={S.labelLeft}>Trees</Text>
        <TextInput
          style={S.input}
          placeholder="0.0"
          keyboardType="decimal-pad"
          value={trees}
          onChangeText={setTrees}
        />
        <Text style={S.suffix}>Coverage %</Text>
      </Row>

      <Row>
        <Text style={S.labelLeft}>Bushes/Shrubs</Text>
        <TextInput
          style={S.input}
          placeholder="0.0"
          keyboardType="decimal-pad"
          value={shrubs}
          onChangeText={setShrubs}
        />
        <Text style={S.suffix}>Coverage %</Text>
      </Row>

      <Row>
        <Text style={S.labelLeft}>Groundcover</Text>
        <TextInput
          style={S.input}
          placeholder="0.0"
          keyboardType="decimal-pad"
          value={ground}
          onChangeText={setGround}
        />
        <Text style={S.suffix}>Coverage %</Text>
      </Row>

      {/* Checkbox list */}
      <CheckboxRow label="Dry" value={isDry} onChange={setIsDry} />
      <CheckboxRow label="Moist" value={isMoist} onChange={setIsMoist} />
      <CheckboxRow label="Wet" value={isWet} onChange={setIsWet} />
      <CheckboxRow label="Flowing" value={isFlowing} onChange={setIsFlowing} />
      <CheckboxRow label="Seep" value={isSeep} onChange={setIsSeep} />
      <CheckboxRow label="Spring" value={isSpring} onChange={setIsSpring} />

      {/* Add photo */}
      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={addPhoto}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      {/* Footer actions */}
      <View style={S.footerRow}>
        <TouchableOpacity style={[S.btn, S.btnLight]} onPress={back}>
          <Text style={S.btnLightText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/* ---------- small inline checkbox ---------- */
function CheckboxRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Pressable
      style={S.rowToggle}
      onPress={() => onChange(!value)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value }}
      hitSlop={10}
    >
      <View style={S.checkboxOuter}>{value ? <View style={S.checkboxInner} /> : null}</View>
      <Text style={S.rowText}>{label}</Text>
    </Pressable>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <View style={S.row}>{children}</View>;
}

const S = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
  section: { fontWeight: '700', marginBottom: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  labelLeft: { width: 140, fontSize: 15 },
  input: {
    flexGrow: 1,
    maxWidth: 110,
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  suffix: { width: 92, color: '#6B7280', fontSize: 13 },

  rowToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  rowText: { fontSize: 15 },

  checkboxOuter: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#4B5563',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxInner: {
    width: 12,
    height: 12,
    backgroundColor: '#2563EB',
  },

  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb', marginTop: 12 },
  btnGhostText: { fontWeight: '600' },
  footerRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  btnLight: { flex: 1, backgroundColor: '#F3F4F6' },
  btnLightText: { fontWeight: '600', color: '#111827' },
  btnPrimary: { flex: 1, backgroundColor: '#2563eb' },
  btnPrimaryText: { fontWeight: '600', color: '#fff' },
});
