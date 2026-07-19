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
        }
    }

})


export const {login,logout} = authSlice.actions
export default authSlice.reducer