import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AnimatedCharacter(){ 
  return (
    <View style={styles.placeholder}>
      <Text>Animirani lik (placeholder)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { width:140, height:140, borderRadius:70, backgroundColor:'#fff', justifyContent:'center', alignItems:'center' }
});
