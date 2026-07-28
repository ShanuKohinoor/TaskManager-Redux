import { createSlice } from "@reduxjs/toolkit";

const savedData = localStorage.getItem('data');
const savedUser = savedData ? JSON.parse(savedData) : null;

const initialState = {
    user: savedUser?.user || null,
    isLoggedIn : savedUser ? true : false,
    token: savedUser?.token || null
}


const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{
        login:(state,action)=>{
            state.user = action.payload.user;
            state.isLoggedIn= true;
            state.token= action.payload.token
        },
        logout:(state)=>{
            state.user =null,
            state.isLoggedIn=false,
            state.token=null
            localStorage.removeItem("data");
        },
        updateUser:(state,action)=>{
           state.user = action.payload;
         }
    }

})


export const {login,logout,updateUser} = authSlice.actions
export default authSlice.reducer