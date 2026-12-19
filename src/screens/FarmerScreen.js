import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, FlatList, Image } from 'react-native';
import api from '../services/api';

export default function FarmerScreen() {
  const [form, setForm] = useState({ name: '', category: 'Mixed', price: '', stock: '', description: '', image: '' });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadProducts = () => {
    api.get('/farmer/my-products').then(res => setProducts(res.data.products));
  };

  useEffect(() => { loadProducts(); }, []);

  const upload = async () => {
    setLoading(true);
    try {
      await api.post('/farmer/upload-stock', form);
      Alert.alert('Success', 'Stock uploaded. Alert sent to shop owner.');
      setForm({ name: '', category: 'Mixed', price: '', stock: '', description: '', image: '' });
      loadProducts();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Farmer Dashboard 🌾</Text>

      <TextInput style={styles.input} placeholder="Flower Name" value={form.name} onChangeText={v => setForm({...form, name: v})} />
      <TextInput style={styles.input} placeholder="Price" value={form.price} onChangeText={v => setForm({...form, price: v})} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Stock Quantity" value={form.stock} onChangeText={v => setForm({...form, stock: v})} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Image URL (optional)" value={form.image} onChangeText={v => setForm({...form, image: v})} />
      <TextInput style={[styles.input, { height: 80 }]} placeholder="Description" value={form.description} onChangeText={v => setForm({...form, description: v})} multiline />

      <TouchableOpacity style={styles.btn} onPress={upload} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Uploading...' : 'Upload Stock & Alert'}</Text>
      </TouchableOpacity>

      <Text style={styles.section}>My Stock</Text>
      {products.map(p => (
        <View key={p.id} style={styles.product}>
          <Image source={{ uri: p.image }} style={styles.img} />
          <View>
            <Text style={styles.pname}>{p.name}</Text>
            <Text>₹{p.price} • Stock: {p.stock}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#e91e63' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  btn: { backgroundColor: '#4caf50', padding: 14, borderRadius: 30, alignItems: 'center', marginVertical: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  product: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 8, alignItems: 'center' },
  img: { width: 60, height: 60, borderRadius: 6, marginRight: 10 },
  pname: { fontWeight: '600' },
});