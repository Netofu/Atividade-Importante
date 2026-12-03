import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

const CATEGORIES = [
  { key: '', label: 'Todas' },
  { key: 'alimentacao', label: 'Alimentação' },
  { key: 'transporte', label: 'Transporte' },
  { key: 'lazer', label: 'Lazer' },
  { key: 'saude', label: 'Saúde' },
  { key: 'outros', label: 'Outros' },
];

export default function FilterBar({ selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar}>
      {CATEGORIES.map((c) => {
        const active = selected === c.key;
        return (
          <TouchableOpacity
            key={c.key || 'all'}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(c.key)}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{c.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: { paddingVertical: 8, paddingHorizontal: 12, maxHeight: 50 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#e5e7eb', marginRight: 8,
  },
  chipActive: { backgroundColor: '#1e40af' },
  chipText: { color: '#374151', fontWeight: '500' },
  chipTextActive: { color: '#fff' },
});
