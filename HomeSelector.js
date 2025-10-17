import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeSelector({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Family Linker</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('ParentDashboard')}>
        <Text style={styles.btnText}>Ja sam roditelj</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnAlt} onPress={() => navigation.navigate('ChildDashboard')}>
        <Text style={styles.btnText}>Ja sam dijete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#FFFFFF' },
  title: { fontSize:28, marginBottom:24 },
  btn: { backgroundColor:'#1E3A8A', padding:14, borderRadius:10, width:220, alignItems:'center', marginBottom:12 },
  btnAlt: { backgroundColor:'#10B981', padding:14, borderRadius:10, width:220, alignItems:'center' },
  btnText: { color:'#fff', fontSize:16 }
});
