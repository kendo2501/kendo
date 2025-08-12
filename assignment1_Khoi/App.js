// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Kendo from './components/First';
import GamesScreen from './components/GamesScreen';
import DummyScreen from './components/DummyScreen'; 

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="UngDung"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            switch (route.name) {
              case 'UngDung':
                iconName = 'apps-outline';
                break;
              case 'TroChoi':
                iconName = 'game-controller-outline';
                break;
              case 'TimKiem':
                iconName = 'search-outline';
                break;
              case 'Sach':
                iconName = 'book-outline';
                break;
              default:
                iconName = 'ellipse-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#0066CC',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen
          name="TroChoi"
          component={GamesScreen}
          options={{ title: 'Trò chơi' }}
        />
        <Tab.Screen
          name="UngDung"
          component={Kendo}
          options={{ title: 'Ứng dụng' }}
        />
        <Tab.Screen
          name="TimKiem"
          component={DummyScreen}
          options={{ title: 'Tìm kiếm' }}
        />
        <Tab.Screen
          name="Sach"
          component={DummyScreen}
          options={{ title: 'Sách' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
