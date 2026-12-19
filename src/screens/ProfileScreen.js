import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({ fullName: user?.name || '', phone: '', street: '', city: '', pincode: '' });

  const load = () => api.get('/addresses').then(res => setAddresses(res.data.addresses));

  useEffect(() => { load(); }, []);

  const addAddress = async () => {
    try {
      await api.post('/addresses', form);
      Alert.alert('Success', 'Address saved');
      setForm({ fullName: user?.name || '', phone: '', street: '', city: '', pincode: '' });
      load();
    } catch (err) {
      Alert.alert('Error', 'Failed to save address');
    }
  };

  const remove = async (id) => {
    await api.delete(`/addresses/${id}`);
    load();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <View style={styles.card}>
        <Text>Name: {user?.name}</Text>
        <Text>Email: {user?.email}</Text>
        <Text>Role: {user?.role}</Text>
      </View>

      <Text style={styles.section}>Saved Addresses</Text>
      {addresses.map(a => (
        <View key={a.id} style={styles.card}>
          <Text style={{ fontWeight: 'bold' }}>{a.fullName}</Text>
          <Text>{a.phone}</Text>
          <Text>{a.street}, {a.city} - {a.pincode}</Text>
          <TouchableOpacity onPress={() => remove(a.id)}>
            <Text style={{ color: 'red', marginTop: 6 }}>Delete</Text>
          </TouchableOpacity>
        </View>
      ))}

      <Text style={styles.section}>Add Address</Text>
      <TextInput style={styles.input} placeholder="Full Name" value={form.fullName} onChangeText={v => setForm({...form, fullName: v})} />
      <TextInput style={styles.input} placeholder="Phone" value={form.phone} onChangeText={v => setForm({...form, phone: v})} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Street" value={form.street} onChangeText={v => setForm({...form, street: v})} />
      <TextInput style={styles.input} placeholder="City" value={form.city} onChangeText={v => setForm({...form, city: v})} />
      <TextInput style={styles.input} placeholder="Pincode" value={form.pincode} onChangeText={v => setForm({...form, pincode: v})} keyboardType="numeric" />
      <TouchableOpacity style={styles.btn} onPress={addAddress}>
        <Text style={styles.btnText}>Save Address</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#e91e63', marginBottom: 16 },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  btn: { backgroundColor: '#e91e63', padding: 14, borderRadius: 30, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
});