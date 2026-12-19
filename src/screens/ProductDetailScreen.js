import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Linking, Alert } from 'react-native';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/products/${id}`).then(res => {
      setProduct(res.data.product);
      api.get('/products', { params: { category: res.data.product.category } })
        .then(r => setRelated(r.data.products.filter(p => p.id !== id).slice(0, 3)));
    });
  }, [id]);

  if (!product) return <ActivityIndicator size="large" color="#e91e63" style={{ flex: 1 }} />;

  const images = product.images || [product.image];

  const addWishlist = async () => {
    try {
      await api.post(`/wishlist/${product.id}`);
      Alert.alert('Added', 'Added to wishlist');
    } catch (e) {
      Alert.alert('Error', 'Could not add to wishlist');
    }
  };

  const whatsapp = () => {
    const msg = `Hi, I want to order: ${product.name} (₹${product.price})`;
    Linking.openURL(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: images[0] }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty(qty + 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.btn} onPress={() => { addToCart(product, qty); navigation.navigate('Cart'); }}>
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>

        {user && (
          <TouchableOpacity style={[styles.btn, { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e91e63', marginTop: 10 }]} onPress={addWishlist}>
            <Text style={{ color: '#e91e63', fontWeight: 'bold' }}>❤️ Add to Wishlist</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.btn, { backgroundColor: '#25D366', marginTop: 10 }]} onPress={whatsapp}>
          <Text style={styles.btnText}>WhatsApp Order</Text>
        </TouchableOpacity>

        {related.length > 0 && (
          <View style={{ marginTop: 24 }}>
            <Text style={styles.section}>Related Products</Text>
            {related.map(p => (
              <TouchableOpacity key={p.id} style={styles.related} onPress={() => navigation.push('ProductDetail', { id: p.id })}>
                <Image source={{ uri: p.images?.[0] || p.image }} style={styles.relatedImg} />
                <View>
                  <Text>{p.name}</Text>
                  <Text style={{ color: '#e91e63' }}>₹{p.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 280 },
  content: { padding: 16 },
  category: { color: '#e91e63' },
  name: { fontSize: 22, fontWeight: 'bold', marginVertical: 6 },
  price: { fontSize: 20, color: '#e91e63', fontWeight: 'bold' },
  desc: { marginVertical: 10, color: '#555' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  qtyBtn: { backgroundColor: '#f0f0f0', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  qty: { marginHorizontal: 14, fontSize: 16 },
  btn: { backgroundColor: '#e91e63', padding: 14, borderRadius: 30, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  section: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  related: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  relatedImg: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
});