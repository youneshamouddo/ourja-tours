import { configureStore } from "@reduxjs/toolkit";
import titleSlice from '../slices/titleSlice';
import userSlice from '../slices/userSlice';


const store = configureStore({
    reducer: {
        title : titleSlice,
        user : userSlice,
        
       
    }
})

export default store;