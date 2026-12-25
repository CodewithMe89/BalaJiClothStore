import {configureStore} from '@reduxjs/toolkit'
import productSlice from './slice/ProductSlice.js'
import cartSlice from './slice/CartSlice'
import userReducer from './slice/UserSlice.js';

export const Store = configureStore({
    reducer:{
        product: productSlice,
        cart : cartSlice,
        user: userReducer
    }
})

export default Store
