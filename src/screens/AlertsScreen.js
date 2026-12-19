import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import api from '../services/api';

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api.get('/farmer/alerts').then(res => setAlerts(res.data.alerts));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Stock Alerts 📱</Text>
      <FlatList
        data={alerts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.type}>{item.type === 'new_stock' ? '🆕 New Stock' : '🔄 Update'}</Text>
            <Text style={styles.message}>{item.message}</Text>
            <Text style={styles.time}>{new Date(item.createdAt).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No alerts yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#e91e63' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#e91e63' },
  type: { fontWeight: 'bold', marginBottom: 4 },
  message: { marginBottom: 6 },
  time: { fontSize: 12, color: '#888' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});