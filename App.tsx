import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Provider } from 'react-redux';
import store from './src/store/store';
import { navigationRef } from './src/utils/navigation';
import pathnames from './src/utils/pathnames';
import screen from './src/utils/screens';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator initialRouteName={pathnames.SPLASH_SCREEN} screenOptions={{ headerShown: false }}>
          {screen.map((item) => {
            return (
              <Stack.Screen
                key={item.name}
                name={item.name}
                component={item.component} 
              />
            )
          })}
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;