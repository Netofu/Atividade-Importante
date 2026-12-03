import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('@fincontrol:token');
      const userJson = await AsyncStorage.getItem('@fincontrol:user');
      if (token && userJson) setUser(JSON.parse(userJson));
      setLoading(false);
    })();
  }, []);

  const signIn = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    await AsyncStorage.setItem('@fincontrol:token', data.token);
    await AsyncStorage.setItem('@fincontrol:user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const signUp = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password });
    await signIn(email, password);
  };

  const signOut = async () => {
    await AsyncStorage.multiRemove(['@fincontrol:token', '@fincontrol:user']);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
