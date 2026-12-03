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
