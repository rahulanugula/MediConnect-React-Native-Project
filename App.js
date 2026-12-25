import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { LoginScreen, RegisterScreen } from './src/screens/AuthScreens';
import MainTabs from './src/navigation/MainTabs';
const Stack = createNativeStackNavigator();
export default function App() {
  return <NavigationContainer><StatusBar style="dark" /><Stack.Navigator initialRouteName="Login" screenOptions={{headerShown:false}}><Stack.Screen name="Login" component={LoginScreen}/><Stack.Screen name="Register" component={RegisterScreen}/><Stack.Screen name="Main" component={MainTabs}/></Stack.Navigator></NavigationContainer>;
}