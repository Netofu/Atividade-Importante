import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const LABELS = {
  alimentacao: 'Alimentação',
  transporte: 'Transporte',
  lazer: 'Lazer',
  saude: 'Saúde',
  outros: 'Outros',
};

export default function ExpenseItem({ item, onPress, onLongPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={400}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.meta}>
          {LABELS[item.category] || item.category} •{' '}
          {new Date(item.date).toLocaleDateString('pt-BR')}
        </Text>
      </View>
      <Text style={styles.amount}>
        R$ {item.amount.toFixed(2).replace('.', ',')}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', padding: 14,
    backgroundColor: '#fff', borderRadius: 8, marginHorizontal: 12, marginVertical: 4,
    elevation: 1,
  },
  description: { fontSize: 16, fontWeight: '600', color: '#111827' },
  meta: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  amount: { fontSize: 16, fontWeight: 'bold', color: '#b91c1c' },
});
