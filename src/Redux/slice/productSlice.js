import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProductData = createAsyncThunk("allProduct/fetchProductData",async()=>{
    const result =await axios.get("https://dummyjson.com/product")
    localStorage.setItem("products",JSON.stringify(result.data.products))
    return result.data.products
})


const productSlice =createSlice({
    name:"allProducts",
    initialState:{
        products:[],
        productsDummy:[],
        loading:false,
        error:""
    },
    reducers:{
            searchProduct:(state,action)=>{
                state.products=state.productsDummy.filter(item=>item.title.toLowerCase().includes(action.payload))
            }

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProductData.pending,(state)=>{
            state.loading=true
        }),
        builder.addCase(fetchProductData.fulfilled,(state,action)=>{
            state.products=action.payload
            state.productsDummy=action.payload
            state.loading=false
        }),
        builder.addCase(fetchProductData.rejected,(state,action)=>{
            state.error="API failed.... please try after some time"
            state.products=[]
            state.productsDummy=[]
            state.loading=false
        })
    }
})

export const {searchProduct} = productSlice.actions
export default productSlice.reducer