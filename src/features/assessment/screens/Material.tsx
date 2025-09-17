// src/features/assessment/screens/Material.tsx
import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function Material() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  // local editable state (strings for inputs to avoid cursor jumps)
  const [state, setState] = useState({
    IsRock: !!(data as any).IsRock,
    IsBedding: !!(data as any).IsBedding,
    IsJoints: !!(data as any).IsJoints,
    IsFractures: !!(data as any).IsFractures,
    IsSoil: !!(data as any).IsSoil,

    ClayPercent: valToStr((data as any).ClayPercent),
    SiltPercent: valToStr((data as any).SiltPercent),
    SandPercent: valToStr((data as any).SandPercent),
    GravelPercent: valToStr((data as any).GravelPercent),
  });

  function valToStr(v: unknown) {
    if (v === null || v === undefined) return '';
    const n = Number(v);
    return Number.isFinite(n) ? String(n) : '';
  }

  const save = () => {
    setData({
      IsRock: state.IsRock,
      IsBedding: state.IsBedding,
      IsJoints: state.IsJoints,
      IsFractures: state.IsFractures,
      IsSoil: state.IsSoil,
      ClayPercent: num(state.ClayPercent),
      SiltPercent: num(state.SiltPercent),
      SandPercent: num(state.SandPercent),
      GravelPercent: num(state.GravelPercent),
    });
  };

  const next = () => {
    save();
    nav.navigate('VegetationWaterContent');
  };
  const back = () => {
    save();
    nav.goBack();
  };

  return (
    <View style={S.wrap}>
      <Text style={S.h}>Material</Text>

      {/* left column: checkboxes (using Switch for simplicity) */}
      <CheckRow
        label="Rock"
        value={state.IsRock}
        onChange={v => setState(p => ({ ...p, IsRock: v }))}
      />
      <CheckRow
        label="Bedding"
        value={state.IsBedding}
        onChange={v => setState(p => ({ ...p, IsBedding: v }))}
      />
      <CheckRow
        label="Joints"
        value={state.IsJoints}
        onChange={v => setState(p => ({ ...p, IsJoints: v }))}
      />
      <CheckRow
        label="Fractures"
        value={state.IsFractures}
        onChange={v => setState(p => ({ ...p, IsFractures: v }))}
      />
      <CheckRow
        label="Soil"
        value={state.IsSoil}
        onChange={v => setState(p => ({ ...p, IsSoil: v }))}
      />

      {/* percentages */}
      <PercentField
        label="Clay"
        value={state.ClayPercent}
        onChange={v => setState(p => ({ ...p, ClayPercent: v }))}
      />
      <PercentField
        label="Silt"
        value={state.SiltPercent}
        onChange={v => setState(p => ({ ...p, SiltPercent: v }))}
      />
      <PercentField
        label="Sand"
        value={state.SandPercent}
        onChange={v => setState(p => ({ ...p, SandPercent: v }))}
      />
      <PercentField
        label="Gravel"
        value={state.GravelPercent}
        onChange={v => setState(p => ({ ...p, GravelPercent: v }))}
      />

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={() => nav.navigate('Photos')}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        <TouchableOpacity style={[S.btn, S.btnGhost, { flex: 1 }]} onPress={back}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary, { flex: 1 }]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ——— little helpers ———
function num(s: string) {
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

function CheckRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <View style={S.row}>
      <Text style={S.rowLabel}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );
}

function PercentField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={S.row}>
      <Text style={S.rowLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <TextInput
          style={[S.input, { width: 100 }]}
          keyboardType="numeric"
          placeholder="0.0"
          value={value}
          onChangeText={onChange}
        />
        <Text>Est %</Text>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
  h: { fontWeight: '700', marginBottom: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  rowLabel: { fontSize: 15, color: '#111827' },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  btn: {
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnGhost: { borderWidth: 1, borderColor: '#E5E7EB', marginTop: 12 },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
});
