import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import api from '../services/api';

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my').then(res => setOrders(res.data.orders));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>
      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.id}>Order #{item.id.slice(0, 8)}</Text>
            <Text style={styles.amount}>₹{item.totalAmount}</Text>
            <Text>Status: {item.status}</Text>
            {item.deliveryDate && <Text>Delivery: {item.deliveryDate} ({item.deliverySlot})</Text>}
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No orders yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#e91e63' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10 },
  id: { fontWeight: 'bold' },
  amount: { color: '#e91e63', fontWeight: 'bold', marginVertical: 4 },
  date: { fontSize: 12, color: '#888', marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});