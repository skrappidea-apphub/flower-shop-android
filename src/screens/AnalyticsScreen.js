import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import api from '../services/api';

export default function AnalyticsScreen() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/analytics/analytics').then(res => setData(res.data.analytics));
  }, []);

  if (!data) return <Text style={{ padding: 20 }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Analytics</Text>
      <View style={styles.card}><Text style={styles.big}>₹{data.totalRevenue}</Text><Text>Total Revenue</Text></View>
      <View style={styles.card}><Text style={styles.big}>{data.totalOrders}</Text><Text>Total Orders</Text></View>
      <View style={styles.card}><Text style={styles.big}>₹{data.averageOrderValue}</Text><Text>Avg Order Value</Text></View>

      <Text style={styles.section}>Top Products</Text>
      {data.topProducts.map(p => (
        <View key={p.name} style={styles.row}>
          <Text>{p.name}</Text>
          <Text style={{ fontWeight: 'bold' }}>{p.qty} sold</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffafc' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#e91e63', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, alignItems: 'center' },
  big: { fontSize: 24, fontWeight: 'bold', color: '#e91e63' },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
});