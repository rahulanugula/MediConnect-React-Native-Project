import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import DoctorsScreen from '../screens/DoctorsScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import {colors} from '../theme';
const Tab=createBottomTabNavigator();
export default function MainTabs(){return <Tab.Navigator screenOptions={{headerStyle:{backgroundColor:'#fff'},headerTintColor:colors.dark,tabBarActiveTintColor:colors.primary,tabBarStyle:{height:62,paddingBottom:8,paddingTop:6}}}><Tab.Screen name="Home" component={HomeScreen}/><Tab.Screen name="Doctors" component={DoctorsScreen}/><Tab.Screen name="Appointments" component={AppointmentsScreen}/><Tab.Screen name="Profile" component={ProfileScreen}/></Tab.Navigator>}