import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function ParentDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Parent Dashboard</Text>
      <ScrollView style={{flex:1, width:'100%'}}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Danas</Text>
          <Text>3/5 zadataka završeno</Text>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionText}>+ Dodaj podsjetnik</Text></TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}><Text style={styles.actionText}>🎙 Pošalji poruku</Text></TouchableOpacity>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Raspored</Text>
          <Text>Pogledaj ruksak i predmete za danas</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, paddingTop:50, paddingHorizontal:16, backgroundColor:'#0f172a' },
  header: { color:'#fff', fontSize:22, marginBottom:12 },
  card: { backgroundColor:'#111827', padding:16, borderRadius:10, marginBottom:12 },
  cardTitle: { color:'#fff', fontSize:16, marginBottom:6 },
  row: { flexDirection:'row', justifyContent:'space-between', marginBottom:12 },
  actionBtn: { backgroundColor:'#2563eb', padding:12, borderRadius:8, flex:1, marginHorizontal:6, alignItems:'center' },
  actionText: { color:'#fff' }
});
