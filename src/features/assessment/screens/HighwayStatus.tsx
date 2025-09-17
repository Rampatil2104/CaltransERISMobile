import React, { useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';

export default function HighwayStatus() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  // convenience values
  const open = !!data.IsHighwayOpen;
  const shoulder = !!data.IsShoulderClosed;
  const laneClosed = !!data.IsLaneClosed;
  const oneWay = !!data.IsOneWayClosed;
  const twoWay = !!data.IsTwoWayClosed;
  const closedCount = String(data.ClosedLanes ?? '');

  // mutually-exclusive helpers
  const toggleOpen = () => {
    const next = !open;
    if (next) {
      setData({
        IsHighwayOpen: true,
        IsLaneClosed: false,
        IsOneWayClosed: false,
        IsTwoWayClosed: false,
        // keep shoulder independent
      });
    } else {
      setData({ IsHighwayOpen: false });
    }
  };

  const toggleLaneClosed = () => {
    const next = !laneClosed;
    setData({
      IsLaneClosed: next,
      // if we’re closing lanes, highway cannot be “open”
      ...(next ? { IsHighwayOpen: false } : {}),
    });
  };

  const toggleOneWay = () => {
    const next = !oneWay;
    setData({
      IsOneWayClosed: next,
      // if any direction closure is on, highway isn’t “open”
      ...(next ? { IsHighwayOpen: false } : {}),
      // two-way and one-way are mutually exclusive
      ...(next ? { IsTwoWayClosed: false } : {}),
    });
  };

  const toggleTwoWay = () => {
    const next = !twoWay;
    setData({
      IsTwoWayClosed: next,
      ...(next ? { IsHighwayOpen: false } : {}),
      ...(next ? { IsOneWayClosed: false } : {}),
    });
  };

  const toggleShoulder = () => setData({ IsShoulderClosed: !shoulder });

  const goPhotos = () => nav.navigate('Photos');
  const back = () => nav.goBack();
  const next = () => nav.navigate('PavementGroundStatus');

  return (
    <View style={S.wrap}>
      <Text style={S.title}>Highway Status</Text>

      <CheckRow label="Open" value={open} onToggle={toggleOpen} />

      <CheckRow label="Shoulder Closed" value={shoulder} onToggle={toggleShoulder} />

      <CheckRow label="Lane(s) Closed" value={laneClosed} onToggle={toggleLaneClosed} />
      {laneClosed && (
        <View style={S.inlineRow}>
          <TextInput
            style={[S.input, { flex: 0.35 }]}
            placeholder="0"
            keyboardType="numeric"
            value={closedCount}
            onChangeText={(v) => setData({ ClosedLanes: Number(v) || 0 })}
          />
          <Text style={{ marginLeft: 8 }}>Lanes</Text>
        </View>
      )}

      <CheckRow label="One-Way Closed" value={oneWay} onToggle={toggleOneWay} />
      <CheckRow label="Two-Way Closed" value={twoWay} onToggle={toggleTwoWay} />

      <TouchableOpacity style={[S.btn, S.btnGhost]} onPress={goPhotos}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={S.ctaRow}>
        <TouchableOpacity style={[S.btn, S.btnGhost, { flex: 1 }]} onPress={back}>
          <Text style={S.btnGhostText}>Back</Text>
        </TouchableOpacity>
        <View style={{ width: 12 }} />
        <TouchableOpacity style={[S.btn, S.btnPrimary, { flex: 1 }]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function CheckRow({
  label,
  value,
  onToggle,
}: {
  label: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <TouchableOpacity style={S.row} onPress={onToggle} activeOpacity={0.7}>
      <View style={[S.box, value && S.boxOn]} />
      <Text style={S.rowText}>{label}</Text>
    </TouchableOpacity>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  rowText: { fontSize: 15, marginLeft: 10 },
  box: {
    width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, borderColor: '#9CA3AF',
    backgroundColor: '#fff',
  },
  boxOn: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  inlineRow: { flexDirection: 'row', alignItems: 'center', paddingLeft: 30, marginTop: -6, marginBottom: 8 },
  input: {
    height: 40, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 6, paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  btn: {
    height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 14,
  },
  btnGhost: { borderWidth: 1, borderColor: '#E5E7EB' },
  btnGhostText: { color: '#111827', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '700' },
  ctaRow: { flexDirection: 'row', marginTop: 6 },
});
