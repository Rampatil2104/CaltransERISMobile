import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

type Dist =
  | 'Advancing'
  | 'Retrogressing'
  | 'Enlarging'
  | 'Widening'
  | 'Moving'
  | 'Confined';

const INCIDENTS = [
  { key: 'IsFall',                 label: '(Rock) Fall' },
  { key: 'IsTopple',               label: 'Topple' },
  { key: 'IsSlide',                label: 'Slide' },
  { key: 'IsSpread',               label: 'Spread' },
  { key: 'IsFlow',                 label: 'Flow' },
  { key: 'IsCompound',             label: 'Compound' },
  { key: 'IsErosion',              label: 'Erosion' },
  { key: 'IsSurfacialSloughing',   label: 'Surfacial Sloughing' },
  { key: 'IsScouredToe',           label: 'Scoured Toe' },
  { key: 'IsWashout',              label: 'Washout' },
] as const;

const DISTRIBUTIONS: Dist[] = [
  'Advancing',
  'Retrogressing',
  'Enlarging',
  'Widening',
  'Moving',
  'Confined',
];

export default function IncidentType() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const toggle = (k: (typeof INCIDENTS)[number]['key']) => {
    const current = (data as any)[k];
    setData({ [k]: !current } as any);
  };

  const setDistribution = (d: Dist) => setData({ Distribution: d });

  return (
    <View style={S.wrap}>
      <Text style={S.h1}>Slope / Landslide Status</Text>

      <View style={S.columns}>
        {/* Incident Type (checkboxes) */}
        <View style={S.col}>
          <Text style={S.groupTitle}>Incident Type</Text>
          {INCIDENTS.map(it => {
            const checked = !!(data as any)[it.key];
            return (
              <TouchableOpacity
                key={it.key}
                style={S.row}
                onPress={() => toggle(it.key)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
              >
                <View style={[S.checkbox, checked && S.checkboxOn]} />
                <Text style={S.rowText}>{it.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Distribution (radio) */}
        <View style={S.col}>
          <Text style={S.groupTitle}>Distribution</Text>
          {DISTRIBUTIONS.map(opt => {
            const selected = (data as any).Distribution === opt;
            return (
              <TouchableOpacity
                key={opt}
                style={S.row}
                onPress={() => setDistribution(opt)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
              >
                <View style={S.radioOuter}>
                  {selected ? <View style={S.radioInner} /> : null}
                </View>
                <Text style={S.rowText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Add Photo */}
      <TouchableOpacity
        style={[S.btn, S.btnGhost, { alignSelf: 'flex-start', marginTop: 12 }]}
        onPress={() => nav.navigate('Photos')}
      >
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      {/* Footer actions */}
      <View style={S.footer}>
        <TouchableOpacity style={[S.btn, S.btnGhost, S.btnHalf]} onPress={() => nav.goBack()}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[S.btn, S.btnPrimary, S.btnHalf]}
          onPress={() => nav.navigate('HighwayStatus')}
        >
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  h1: { fontWeight: '700', fontSize: 16, marginBottom: 12, textAlign: 'center' },

  columns: { flexDirection: 'row', gap: 16 },
  col: { flex: 1 },

  groupTitle: { fontWeight: '600', marginBottom: 8 },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  rowText: { fontSize: 15 },

  checkbox: {
    width: 20, height: 20, borderWidth: 2, borderColor: '#9CA3AF',
    borderRadius: 4, marginRight: 10, backgroundColor: 'transparent',
  },
  checkboxOn: { backgroundColor: '#2563eb', borderColor: '#2563eb' },

  radioOuter: {
    width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#9CA3AF',
    marginRight: 10, alignItems: 'center', justifyContent: 'center',
  },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2563eb' },

  btn: { height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnHalf: { flex: 1 },
  btnGhost: { borderWidth: 1, borderColor: '#e5e7eb' },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },

  footer: { flexDirection: 'row', gap: 12, marginTop: 16 },
});
