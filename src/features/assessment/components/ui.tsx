import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export function Section({ title }: { title: string }) {
  return <Text style={S.section}>{title}</Text>;
}

export function NumberField({
  label, value, onChange, suffix, placeholder = '0',
}: {
  label: string;
  value?: number | null;                   // allow empty
  onChange: (n: number | undefined) => void; // report undefined when blank
  suffix?: string;
  placeholder?: string;
}) {
  return (
    <View style={{ marginVertical: 6 }}>
      <Text style={S.label}>
        {label}{suffix ? ` (${suffix})` : ''}
      </Text>
      <TextInput
        style={S.input}
        keyboardType="numeric"
        placeholder={placeholder}
        value={value === undefined || value === null ? '' : String(value)}
        onChangeText={(t) => {
          const trimmed = t.trim();
          if (trimmed === '') return onChange(undefined); // <-- no 0 when blank
          const n = Number(trimmed);
          onChange(Number.isFinite(n) ? n : undefined);
        }}
      />
    </View>
  );
}

export function Dot({ selected, onPress, text }: { selected: boolean; onPress: () => void; text?: string }) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={[S.dot, selected && S.dotOn]} />
      {text ? <Text>{text}</Text> : null}
    </Pressable>
  );
}

export function YesNoRow({
  label, value, onChange,
}: { label: string; value?: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={S.row}>
      <Text style={S.rowText}>{label}</Text>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <Dot selected={!!value} onPress={() => onChange(true)} text="Yes" />
        <Dot selected={!value} onPress={() => onChange(false)} text="No" />
      </View>
    </View>
  );
}

/** Checkbox row used across multiple screens */
export function CheckRow({
  label, value, onChange,
}: { label: string; value?: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={S.row}>
      <Text style={S.rowText}>{label}</Text>
      <Pressable onPress={() => onChange(!value)} style={{ padding: 6 }}>
        <View style={[S.checkbox, value && S.checkboxOn]} />
      </Pressable>
    </View>
  );
}

const S = StyleSheet.create({
  section: { fontWeight: '700', marginTop: 8, marginBottom: 6, color: '#111827' },
  label: { color: '#6B7280', marginBottom: 4, fontSize: 12 },
  input: { height: 40, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 6, paddingHorizontal: 10, backgroundColor: '#fff' },

  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  rowText: { fontSize: 15, color: '#111827' },

  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: '#6B7280' },
  dotOn: { borderColor: '#2563EB', backgroundColor: '#2563EB' },

  checkbox: { width: 18, height: 18, borderRadius: 4, borderWidth: 2, borderColor: '#6B7280' },
  checkboxOn: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
});
