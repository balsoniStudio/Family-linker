import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ChildDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Hej, Andrej!</Text>
      <View style={styles.characterPlaceholder}>
        <Text style={{fontSize:18}}> (Animirani lik ovdje) </Text>
      </View>
      <View style={styles.cards}>
        <TouchableOpacity style={styles.card}><Text>🎒 Ruksak</Text></TouchableOpacity>
        <TouchableOpacity style={styles.card}><Text>📋 Zadaci</Text></TouchableOpacity>
        <TouchableOpacity style={styles.card}><Text>💬 Poruke</Text></TouchableOpacity>
        <TouchableOpacity style={styles.card}><Text>🏅 Nagrade</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, paddingTop:50, paddingHorizontal:16, backgroundColor:'#FEF3C7' },
  header: { fontSize:22, marginBottom:12 },
  characterPlaceholder: { height:180, borderRadius:12, backgroundColor:'#fff', justifyContent:'center', alignItems:'center', marginBottom:16 },
  cards: { flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between' },
  card: { width:'48%', backgroundColor:'#fff', padding:16, borderRadius:10, marginBottom:12, alignItems:'center' }
});
