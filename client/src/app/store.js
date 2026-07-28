import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice'
import taskReducer from '../features/tasks/taskSlice'
import aiReducer from '../features/ai/aiSlice'


export const store = configureStore({
    reducer:{
        auth: authReducer,
        task: taskReducer,
        ai: aiReducer
    },
   devTools:true
})