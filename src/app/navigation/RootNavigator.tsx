import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import InventoryScreen from '../../features/inventory/screens/InventoryScreen';
import InspireScreen from '../../features/inspire/screens/InspireScreen';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inventory" component={InventoryScreen} />
        <Tab.Screen name="Inspire" component={InspireScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
