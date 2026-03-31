import { createSlice } from '@reduxjs/toolkit';

export const wishlist = createSlice({
  name: 'wishlist',
  initialState: {
    wishlistitems: {},
  },
  reducers: {
    AddWishlistItem: (state, action) => {
      const { userId, item } = action.payload;

      if (!state.wishlistitems[userId]) {
        state.wishlistitems[userId] = [];
      }
      const exist = state.wishlistitems[userId].find(
        product => product.id === item.id,
      );
      if (!exist) {
        state.wishlistitems[userId].push(item);
      }
    },

    removewishlistitem :(state , action)=>{
        const {userId ,itemId}=action.payload
        state.wishlistitems[userId]=state.wishlistitems[userId]?.filter(it =>it.id !==itemId)
    }
  },
});


export const {AddWishlistItem,removewishlistitem}= wishlist.actions
export default wishlist.reducer
