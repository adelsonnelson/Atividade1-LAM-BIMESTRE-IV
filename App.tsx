import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; 

import Feed from './src/screens/Feed';
import NovoPost from './src/screens/NovoPost';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Mural') {
              iconName = focused ? 'images' : 'images-outline';
            } else if (route.name === 'Postar') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } else {
                iconName = 'alert'; // Fallback
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen 
          name="Mural" 
          component={Feed} 
          options={{ title: 'Mural de Fotos' }}
        />
        <Tab.Screen 
          name="Postar" 
          component={NovoPost} 
          options={{ title: 'Nova Postagem' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}