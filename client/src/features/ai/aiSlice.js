import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const initialState ={
    generatedTasks :[],
    loading:false,
    error:null
}

export const generateAITasks = createAsyncThunk(
    'ai/generateAITask',
    async (prompt)=>{
        const res = await axios.post('http://localhost:5000/api/ai/generate-task',{prompt})
        return res.data
    }
)

const aiSlice = createSlice({
    name: 'ai',
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{
        builder
          .addCase(generateAITasks.pending,(state)=>{
            state.loading = true;
            state.error = null
          })

          .addCase(generateAITasks.fulfilled,(state,action)=>{
            state.generatedTasks = action.payload.task.tasks
            state.loading = false;
            state.error = null
          })

          .addCase(generateAITasks.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message
          })
          
    }
})


export default aiSlice.reducer