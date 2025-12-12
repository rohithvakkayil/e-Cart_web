import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./slice/productSlice"
import whishListSlice from "./slice/whishListSlice"
import cartSlice from "./slice/cartSlice"

const cartStore = configureStore({
    reducer:{
        productReducer:productSlice,
        wishListReducer:whishListSlice,
        cartReducer:cartSlice
    }
})
export default cartStore