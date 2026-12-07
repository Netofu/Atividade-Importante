import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
  ActivityIndicator, ScrollView, Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import api from '../services/api';

const CATEGORIES = [
  { key: 'alimentacao', label: 'Alimentação' },
  { key: 'transporte', label: 'Transporte' },
  { key: 'lazer', label: 'Lazer' },
  { key: 'saude', label: 'Saúde' },
  { key: 'outros', label: 'Outros' },
];

export default function ExpenseFormScreen({ route, navigation }) {
  const editing = route.params?.expense;
  const [description, setDescription] = useState(editing?.description || '');
  const [amount, setAmount] = useState(editing ? String(editing.amount) : '');
  const [category, setCategory] = useState(editing?.category || 'alimentacao');
  const [date, setDate] = useState(editing ? new Date(editing.date) : new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount.replace(',', '.'));
    if (!description.trim()) return Alert.alert('Atenção', 'Informe a descrição');
    if (!parsedAmount || parsedAmount <= 0)
      return Alert.alert('Atenção', 'Informe um valor válido');

    const payload = {
      description: description.trim(),
      amount: parsedAmount,
      category,
      date: date.toISOString(),
    };

    setLoading(true);
    try {
      if (editing) {
        await api.put(`/expenses/${editing.id}`, payload);
        Alert.alert('Sucesso', 'Despesa atualizada', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        await api.post('/expenses', payload);
        Alert.alert('Sucesso', 'Despesa cadastrada', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }
    } catch (err) {
      Alert.alert('Erro', err.response?.data?.error || 'Falha ao salvar');
    } finally {
      setLoading(false);
    }
  };

  const onChangeDate = (event, selected) => {
    setShowPicker(Platform.OS === 'ios');
    if (selected) setDate(selected);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Almoço no restaurante"
        value={description}
        onChangeText={setDescription}
        maxLength={120}
      />

      <Text style={styles.label}>Valor (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="0,00"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Categoria</Text>
      <View style={styles.chips}>
        {CATEGORIES.map((c) => {
          const active = category === c.key;
          return (
            <TouchableOpacity
              key={c.key}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setCategory(c.key)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{c.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.label}>Data</Text>
      <TouchableOpacity style={styles.input} onPress={() => setShowPicker(true)}>
        <Text>{date.toLocaleDateString('pt-BR')}</Text>
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChangeDate}
          maximumDate={new Date()}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{editing ? 'Salvar alterações' : 'Cadastrar'}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  label: { fontWeight: '600', marginBottom: 6, marginTop: 12, color: '#374151' },
  input: {
    borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8,
    padding: 12, fontSize: 16,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#e5e7eb',
  },
  chipActive: { backgroundColor: '#1e40af' },
  chipText: { color: '#374151' },
  chipTextActive: { color: '#fff' },
  button: {
    backgroundColor: '#1e40af', padding: 14, borderRadius: 8,
    alignItems: 'center', marginTop: 24,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
