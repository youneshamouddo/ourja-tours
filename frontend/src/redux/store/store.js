import { configureStore } from "@reduxjs/toolkit";
import titleSlice from '../slices/titleSlice';

const store = configureStore({
    reducer: {
        title : titleSlice,
    }
})

export default store;