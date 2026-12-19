import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data.products.slice(0, 6)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" color="#e91e63" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌸 Bloomify</Text>
      <Text style={styles.subtitle}>Fresh Flowers Delivered</Text>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffafc', padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#e91e63', textAlign: 'center' },
  subtitle: { textAlign: 'center', color: '#666', marginBottom: 16 },
  card: { flex: 1, margin: 8, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', elevation: 3 },
  image: { width: '100%', height: 120 },
  name: { padding: 8, fontWeight: '600' },
  price: { paddingHorizontal: 8, paddingBottom: 8, color: '#e91e63', fontWeight: 'bold' },
});