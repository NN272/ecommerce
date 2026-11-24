import {configureStore} from '@reduxjs/toolkit';
import productSlice from './slices/productReducer';
import { filterSlice } from './slices/filterReducer';

const store =  configureStore({
    reducer: {
        products: productSlice,
        filters: filterSlice.reducer
    },
});

console.log(store.getState());

export default store;