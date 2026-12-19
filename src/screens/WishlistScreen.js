import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function WishlistScreen() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  const load = () => api.get('/wishlist').then(res => setProducts(res.data.products));

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    await api.delete(`/wishlist/${id}`);
    load();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wishlist ❤️</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.images?.[0] || item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
              <View style={styles.row}>
                <TouchableOpacity style={styles.btn} onPress={() => addToCart(item)}>
                  <Text style={styles.btnText}>Add to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => remove(item.id)}>
                  <Text style={styles.remove}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Wishlist is empty</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#e91e63' },
  card: { flexDirection: 'row', backgroundColor: '#fff', marginBottom: 12, borderRadius: 12, overflow: 'hidden' },
  image: { width: 90, height: 90 },
  info: { flex: 1, padding: 10 },
  name: { fontWeight: '600' },
  price: { color: '#e91e63', marginVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  btn: { backgroundColor: '#e91e63', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  btnText: { color: '#fff', fontSize: 12 },
  remove: { color: 'red', fontSize: 18, padding: 8 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});