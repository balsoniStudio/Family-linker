import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HeaderBar({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height:60, justifyContent:'center', paddingHorizontal:16, backgroundColor:'#0b1220' },
  title: { color:'#fff', fontSize:18 }
});
