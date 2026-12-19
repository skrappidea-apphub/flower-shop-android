import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'customer', farmName: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleRegister = async () => {
    setLoading(true);
    try {
      await register(form);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput style={styles.input} placeholder="Full Name" value={form.name} onChangeText={v => setForm({...form, name: v})} />
      <TextInput style={styles.input} placeholder="Email" value={form.email} onChangeText={v => setForm({...form, email: v})} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Phone" value={form.phone} onChangeText={v => setForm({...form, phone: v})} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Password" value={form.password} onChangeText={v => setForm({...form, password: v})} secureTextEntry />

      <View style={styles.roleRow}>
        <TouchableOpacity style={[styles.roleBtn, form.role === 'customer' && styles.roleActive]} onPress={() => setForm({...form, role: 'customer'})}>
          <Text>Customer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.roleBtn, form.role === 'farmer' && styles.roleActive]} onPress={() => setForm({...form, role: 'farmer'})}>
          <Text>Farmer</Text>
        </TouchableOpacity>
      </View>

      {form.role === 'farmer' && (
        <TextInput style={styles.input} placeholder="Farm Name" value={form.farmName} onChangeText={v => setForm({...form, farmName: v})} />
      )}

      <TouchableOpacity style={styles.btn} onPress={handleRegister} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Creating...' : 'Register'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#fffafc' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#e91e63' },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#eee' },
  roleRow: { flexDirection: 'row', marginBottom: 12 },
  roleBtn: { flex: 1, padding: 12, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', marginHorizontal: 4, borderRadius: 8 },
  roleActive: { backgroundColor: '#ffeef5', borderColor: '#e91e63' },
  btn: { backgroundColor: '#e91e63', padding: 16, borderRadius: 30, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  link: { textAlign: 'center', marginTop: 16, color: '#e91e63' },
});