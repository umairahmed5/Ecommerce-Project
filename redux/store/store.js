import {  configureStore } from '@reduxjs/toolkit';
import asstorate from './storage';

import persistReducer from 'redux-persist/es/persistReducer';

import persistStore from 'redux-persist/es/persistStore';
import { combinered } from '../slice/combinereducer';
const persistconfiguration = {
  key: 'data',
  storage: asstorate,
};

const persist = persistReducer(persistconfiguration, combinered);

export const stores = configureStore({
  reducer: persist,
});
export const persistor = persistStore(stores);
