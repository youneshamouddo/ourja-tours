import { configureStore } from "@reduxjs/toolkit";
import titleSlice from '../slices/titleSlice';
import userSlice from '../slices/userSlice';
import resirvationSlice from '../slices/resirvationSlice'

const store = configureStore({
    reducer: {
        title : titleSlice,
        user : userSlice,
        resirvation : resirvationSlice,
        
       
    }
})

export default store;