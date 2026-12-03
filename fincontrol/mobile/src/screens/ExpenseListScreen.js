import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, FlatList, StyleSheet, ActivityIndicator, Alert,
  RefreshControl, TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ExpenseItem from '../components/ExpenseItem';
import FilterBar from '../components/FilterBar';

export default function ExpenseListScreen({ navigation }) {
  const { signOut } = useAuth();
  const [data, setData] = useState({ expenses: [], total: 0, count: 0 });
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchExpenses = useCallback(async () => {
    setError(null);
    try {
      const query = category ? `?category=${category}` : '';
      const { data: res } = await api.get(`/expenses${query}`);
      setData(res);
    } catch (err) {
      setError(err.response?.data?.error || 'Falha ao carregar despesas');
    }
  }, [category]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchExpenses().finally(() => setLoading(false));
    }, [fetchExpenses])
  );

  useEffect(() => {
    setLoading(true);
    fetchExpenses().finally(() => setLoading(false));
  }, [fetchExpenses]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchExpenses();
    setRefreshing(false);
  };

  const handleDelete = (expense) => {
    Alert.alert('Excluir despesa', `Deseja excluir "${expense.description}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.delete(`/expenses/${expense.id}`);
            Alert.alert('Sucesso', 'Despesa excluída');
            fetchExpenses();
          } catch (err) {
            Alert.alert('Erro', err.response?.data?.error || 'Falha ao excluir');
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Carregando...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#b91c1c', marginBottom: 8 }}>{error}</Text>
        <TouchableOpacity onPress={fetchExpenses} style={styles.retryBtn}>
          <Text style={{ color: '#fff' }}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total no filtro</Text>
        <Text style={styles.totalValue}>
          R$ {data.total.toFixed(2).replace('.', ',')}
        </Text>
        <Text style={styles.totalCount}>{data.count} despesa(s)</Text>
      </View>

      <FilterBar selected={category} onSelect={setCategory} />

      <FlatList
        data={data.expenses}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ExpenseItem
            item={item}
            onPress={() => navigation.navigate('ExpenseForm', { expense: item })}
            onLongPress={() => handleDelete(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nenhuma despesa encontrada. Toque em "Nova" para criar.
          </Text>
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('ExpenseForm')}
      >
        <Text style={styles.fabText}>+ Nova</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={signOut}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  totalBox: {
    backgroundColor: '#1e40af', padding: 20,
    borderBottomLeftRadius: 16, borderBottomRightRadius: 16,
  },
  totalLabel: { color: '#c7d2fe', fontSize: 12 },
  totalValue: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  totalCount: { color: '#c7d2fe', fontSize: 12, marginTop: 4 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
  fab: {
    position: 'absolute', right: 16, bottom: 80,
    backgroundColor: '#1e40af', paddingHorizontal: 20, paddingVertical: 14,
    borderRadius: 30, elevation: 4,
  },
  fabText: { color: '#fff', fontWeight: 'bold' },
  retryBtn: { backgroundColor: '#1e40af', padding: 12, borderRadius: 8 },
  logout: { position: 'absolute', right: 16, bottom: 20, padding: 8 },
  logoutText: { color: '#6b7280', textDecorationLine: 'underline' },
});
