import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ReminderCard({ title, time }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:8 },
  title: { fontSize:16 },
  time: { color:'#6b7280' }
});
