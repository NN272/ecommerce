import {configureStore} from '@reduxjs/toolkit';
import productSlice from './slices/productReducer';
import { filterSlice } from './slices/filterReducer';

const store =  configureStore({
    reducer: {
        products: productSlice,
        filters: filterSlice.reducer
    },
});

export default store;