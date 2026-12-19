import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data.products))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" color="#e91e63" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { id: item.id })}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
              <TouchableOpacity style={styles.btn} onPress={() => addToCart(item)}>
                <Text style={styles.btnText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffafc' },
  card: { flexDirection: 'row', backgroundColor: '#fff', margin: 8, borderRadius: 12, overflow: 'hidden', elevation: 2 },
  image: { width: 100, height: 100 },
  info: { flex: 1, padding: 12 },
  name: { fontWeight: '600', fontSize: 16 },
  price: { color: '#e91e63', fontWeight: 'bold', marginVertical: 4 },
  btn: { backgroundColor: '#e91e63', padding: 8, borderRadius: 20, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: '600' },
});