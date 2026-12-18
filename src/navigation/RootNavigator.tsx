
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from
  '@react-navigation/native-stack';

import { useAppSelector } from '../hooks/useAppSelector';
import LoginScreen from '../screens/LoginScreen';
import MoviesScreen from '../screens/MoviesScreen';

export type RootStackParamList = {
  Login: undefined;
  Movies: undefined;
};

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen
            name="Movies"
            component={MoviesScreen}
          />
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
