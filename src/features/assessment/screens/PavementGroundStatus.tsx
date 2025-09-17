// src/features/assessment/screens/PavementGroundStatus.tsx
import React, { useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function PavementGroundStatus() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const enabled = !!(data as any).HasPavementGroundCracks;

  const setNum = (k: keyof any) => (v: string) =>
    setData({ [k]: v === '' ? '' : Number(v) || 0 } as any);

  const goPhotos = () => nav.navigate('Photos');
  const next = () => nav.navigate('Material');
  const back = () => nav.goBack();

  return (
    <View style={S.wrap}>
      <Text style={S.title}>Pavement / Ground Status</Text>

      {/* Pavement/Ground Cracks (master switch) */}
      <CheckRow
        label="Pavement/Ground Cracks"
        value={enabled}
        onChange={(v) => setData({ HasPavementGroundCracks: v })}
      />

      <Field
        label="feet, Length"
        value={toStr((data as any).CrackLengthFt)}
        onChangeText={setNum('CrackLengthFt')}
        keyboardType="numeric"
        editable={enabled}
      />
      <Field
        label="inches, Horizontal Disp."
        value={toStr((data as any).HorizontalDispIn)}
        onChangeText={setNum('HorizontalDispIn')}
        keyboardType="numeric"
        editable={enabled}
      />
      <Field
        label="inches, Vertical Disp."
        value={toStr((data as any).VerticalDispIn)}
        onChangeText={setNum('VerticalDispIn')}
        keyboardType="numeric"
        editable={enabled}
      />
      <Field
        label="Inches, Depth of Crack"
        value={toStr((data as any).CrackDepthIn)}
        onChangeText={setNum('CrackDepthIn')}
        keyboardType="numeric"
        editable={enabled}
      />

      <Field
        label="Settlement (inches)"
        value={toStr((data as any).SettlementIn)}
        onChangeText={setNum('SettlementIn')}
        keyboardType="numeric"
        editable={enabled}
      />
      <Field
        label="Bulge (inches)"
        value={toStr((data as any).BulgeIn)}
        onChangeText={setNum('BulgeIn')}
        keyboardType="numeric"
        editable={enabled}
      />

      <CheckRow
        label="Indented by Rocks"
        value={!!(data as any).IndentedByRocks}
        onChange={(v) => setData({ IndentedByRocks: v })}
      />

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={goPhotos}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={S.rowButtons}>
        <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={back}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- little helpers ---------- */

function toStr(v: any) {
  if (v === undefined || v === null) return '';
  return String(v);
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
    <TouchableOpacity style={S.checkRow} onPress={() => onChange(!value)} activeOpacity={0.7}>
      <View style={[S.box, value && S.boxChecked]} />
      <Text style={S.checkLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

function Field({
  label,
  value,
  onChangeText,
  editable = true,
  keyboardType = 'default',
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  editable?: boolean;
  keyboardType?: 'default' | 'numeric' | 'number-pad' | 'decimal-pad';
}) {
  const style = useMemo(
    () => [S.input, !editable && { backgroundColor: '#f3f4f6' }],
    [editable]
  );
  return (
    <View style={S.fieldRow}>
      <TextInput
        style={style as any}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        editable={editable}
        placeholder="0.0"
      />
      <Text style={S.unit}>{label}</Text>
    </View>
  );
}

/* ---------- styles ---------- */

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontWeight: '700', marginBottom: 10 },
  checkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  box: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#9ca3af',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  boxChecked: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  checkLabel: { fontSize: 15, color: '#111827' },

  fieldRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  input: {
    flexBasis: 110,
    height: 40,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    paddingHorizontal: 10,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  unit: { color: '#374151' },

  btn: {
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb', marginTop: 10 },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb', marginTop: 12 },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
  rowButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, gap: 12 },
});
