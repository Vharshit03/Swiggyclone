import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./cartslice"


export const Store = configureStore({
    reducer:{
        CartSlice: CartReducer,
    },
})