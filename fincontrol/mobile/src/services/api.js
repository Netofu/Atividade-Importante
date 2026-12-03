import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️ Troque pelo IP da sua máquina na rede local (ex.: 192.168.0.10)
export const BASE_URL = 'http://192.168.0.10:3000/api';

const api = axios.create({ baseURL: BASE_URL, timeout: 10000 });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@fincontrol:token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
