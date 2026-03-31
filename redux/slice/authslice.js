import { createSlice } from '@reduxjs/toolkit';

export const auth = createSlice({
  name: 'authentication',
  initialState: {
    userdata: [],
    currentlogin: null,
  },

  reducers: {
    signupreducer: (state, action) => {
      state.userdata.push(action.payload);
    },
    loginreducer: (state, action) => {
      state.currentlogin = action.payload;
    },
    currentuser: (state) => {
      state.currentlogin = null;
    },
  },
});
export const { signupreducer, loginreducer, currentuser } = auth.actions;
export default auth.reducer;
