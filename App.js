import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ParentDashboard from './screens/ParentDashboard';
import ChildDashboard from './screens/ChildDashboard';
import HomeSelector from './screens/HomeSelector';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeSelector" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HomeSelector" component={HomeSelector} />
        <Stack.Screen name="ParentDashboard" component={ParentDashboard} />
        <Stack.Screen name="ChildDashboard" component={ChildDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
