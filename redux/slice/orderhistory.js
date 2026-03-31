import { createSlice } from "@reduxjs/toolkit";

export const history = createSlice({
    name : "orderhistorys",
    initialState:{
        orderhistory :{},
    },
    reducers:{
addorder :(state , action) =>{
    const {userid , items}= action.payload

    if (!state.orderhistory[userid]) {
        state.orderhistory[userid]=[]
    }

    const exist = state.orderhistory[userid].find(product => product.id ===items.id)
    if (!exist) {
        state.orderhistory[userid].push(items)
    }
}



    }
})
export const {addorder}=history.actions
export default history.reducer