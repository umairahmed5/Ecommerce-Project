import { combineReducers } from '@reduxjs/toolkit';
import { auth } from './authslice';
import { cart } from './cartslice';
import { wishlist } from './wishlist';
import { history } from './orderhistory';

export const combinered = combineReducers({
  authentication: auth.reducer,
cartdata:cart.reducer,
wishlistdata :wishlist.reducer,
orders :history.reducer
});
