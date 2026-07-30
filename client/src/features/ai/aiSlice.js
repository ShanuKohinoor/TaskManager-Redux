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
        const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/generate-task`,{prompt})
        return res.data
    }
)

const aiSlice = createSlice({
    name: 'ai',
    initialState,
    reducers: {
    clearGeneratedTasks: (state) => {
        state.generatedTasks = [];
    },
    removeGeneratedTask:(state,action)=>{

        state.generatedTasks = state.generatedTasks.filter(
            task => task.title !== action.payload
        )

    }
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

export const { clearGeneratedTasks,removeGeneratedTask } = aiSlice.actions;
export default aiSlice.reducer