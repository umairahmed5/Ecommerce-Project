import { createSlice } from '@reduxjs/toolkit';

export const cart = createSlice({
  name: 'cartdata',
  initialState: {
    cartitem: {},
  },
  reducers: {
    addItem: (state, action) => {
      const { userId, item } = action.payload;

      if (!state.cartitem[userId]) {
        state.cartitem[userId] = [];
      }
      const exist = state.cartitem[userId].find(
        product =>
          product.id === item.id &&
          product.size === item.size &&
          product.color === item.color,
      );

      if (!exist) {
        state.cartitem[userId].push({
          ...item,
          quantity: 1,
        });
      }
    },

    removeItem: (state, action) => {
      const { userId, item } = action.payload;

      state.cartitem[userId] = state.cartitem[userId]?.filter(
        product =>
          !(
            product.id === item.id &&
            product.size === item.size &&
            product.color === item.color
          ),
      );
    },

    increaseqty: (state, action) => {
      const { userId, item } = action.payload;
      const data = state.cartitem[userId]?.find(
        it =>
          it.id === item.id && it.size === item.size && it.color === item.color,
      );
      if (data) {
        data.quantity += 1;
      }
    },

   decreaseqty: (state, action) => {
  const { userId, item } = action.payload;

  const data = state.cartitem[userId]?.find(
    it =>
      it.id === item.id &&
      it.size === item.size &&
      it.color === item.color
  );

  if (data && data.quantity > 1) {
    data.quantity -= 1;
  }
}
  },
});
export const { addItem, removeItem, decreaseqty, increaseqty } = cart.actions;
export default cart.reducer;
