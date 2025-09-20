import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Details from '../screens/Details';
import FlatList from '../screens/Flatlist';
import Getapi from '../screens/Getapi';
import PostApi from '../screens/PostAPI'
const Stack = createNativeStackNavigator();

const Navigations = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen name="Flatlist" component={FlatList} />
        <Stack.Screen name="Getapi" component={Getapi} />
         <Stack.Screen name="PostApi" component={PostApi} />


      </Stack.Navigator>
    </NavigationContainer>
  );
};


export default Navigations;
