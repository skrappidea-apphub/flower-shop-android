import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data.product));
  }, [id]);

  if (!product) return <ActivityIndicator size="large" color="#e91e63" style={{ flex: 1 }} />;

  const handleAdd = () => {
    addToCart(product, qty);
    navigation.navigate('Cart');
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty(qty + 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleAdd}>
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300 },
  content: { padding: 16 },
  category: { color: '#e91e63' },
  name: { fontSize: 24, fontWeight: 'bold', marginVertical: 8 },
  price: { fontSize: 22, color: '#e91e63', fontWeight: 'bold' },
  desc: { marginVertical: 12, color: '#555', lineHeight: 22 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 16 },
  qtyBtn: { backgroundColor: '#f0f0f0', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  qtyText: { fontSize: 20, fontWeight: 'bold' },
  qty: { marginHorizontal: 16, fontSize: 18 },
  btn: { backgroundColor: '#e91e63', padding: 16, borderRadius: 30, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});