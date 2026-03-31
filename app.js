import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import { Provider } from 'react-redux';
import { persistor, stores } from './redux/store/store';
import { PersistGate } from 'redux-persist/integration/react';
import directlogin from './screens.js/directlogin';
import signup from './screens.js/signup';
import login from './screens.js/login';
import Home from './screens.js/home';
import profilescreen from './screens.js/profilescreen';
import productdetail from './screens.js/productdetail';
import cartsc from './screens.js/cartsc';
import wishlistsc from './screens.js/wishlistsc';
import Checkout from './screens.js/checkoutscreen';
import PaymentScreen from './screens.js/paymentscreen';
import orderhistory from './screens.js/orderhistory';

const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <Provider store={stores}>
      <PersistGate persistor={persistor}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="directlogin" component={directlogin} />

            <Stack.Screen name="signup" component={signup} />
            <Stack.Screen name="login" component={login} />

            <Stack.Screen name="home" component={Home} />
            <Stack.Screen name="profilescreen" component={profilescreen} />
            <Stack.Screen name="productdetail" component={productdetail} />
            <Stack.Screen name="cartscsreen" component={cartsc} />
            <Stack.Screen name="wishlistscreen" component={wishlistsc} />
            <Stack.Screen name="checkoutscreen" component={Checkout} />
            <Stack.Screen name="PaymentAddress" component={PaymentScreen} />
            <Stack.Screen name="orders" component={orderhistory} />
          </Stack.Navigator>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
