import React from 'react';
import {StyleSheet} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Kendo from './components/First';
import Windy from './components/Windy';
import TiktokLite from './components/TiktokLite';
import VNeID from './components/VneID';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Kendo">
        <Stack.Screen name="Kendo" component={Kendo}/>
        <Stack.Screen name="AppInfo" component={Windy}/>
        <Stack.Screen name='TiktokLite' component={TiktokLite} />
       <Stack.Screen name='VNeID' component={VNeID}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
