import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'

const initialState = {
    tasks: [],
    search: '',
    filter: 'all',
    sortBy: 'recent',
    loading: false,
    error: null
}


// To fetch task from MongoDB
export const fetchTasks = createAsyncThunk(
      'tasks/fetchTasks',
      async (_, {getState})=>{

        // Get JWT token from Redux auth state
        const token = getState().auth.token;
        
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/tasks`,
          {
            headers:{
              Authorization:`Bearer ${token}`
            }
          }
        )

        return res.data;
      }
)

// To Add task to MongoDB

export const createTask = createAsyncThunk(
    'tasks/createTask',
      async(newTask,{getState,rejectWithValue})=>{
        try{
      // Get token from Redux
        const token = getState().auth.token;

        const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/tasks`,
          newTask,
          {
            headers:{
              Authorization:`Bearer ${token}`
            }
          })
        return res.data;
        
        }catch(error){
            return rejectWithValue(
             error.response?.data?.message || "Failed to create task"

         )}
    }
)

// To delete task from DB.

export const deleteTask =createAsyncThunk(
      'tasks/deleteTask',
      async(id,{getState})=>{
        const token = getState().auth.token;

        await axios.delete(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`,
          {
            headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )
        return id;
      }
)

// To update Task in DB
export const updateTask = createAsyncThunk(
      'tasks/updateTask',
       async({updatedTask,id},{getState})=>{
        const token = getState().auth.token
        const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`,
          updatedTask,
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
        return res.data
       }
)
// To update status in DB
export const updateStatus = createAsyncThunk(
    'tasks/updateStatus',
    async({status,id},{getState})=>{
      const token = getState().auth.token;

        const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`,
          {status},
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
        return res.data
    }
)

const taskSlice = createSlice({
    name: 'task',
    initialState,
    reducers:{
        setSearch: (state,action)=>{
            state.search = action.payload
        },
        setFilter:(state,action)=>{
            state.filter = action.payload
        },
        setSortBy:(state,action)=>{
          state.sortBy = action.payload
        }
    },
    extraReducers:(builder)=>{
        builder
          .addCase(fetchTasks.pending,(state)=>{
            state.loading = true
          })

          .addCase(fetchTasks.fulfilled,(state,action)=>{
            state.tasks = action.payload
            state.loading = false
            state.error = null
          })

          .addCase(fetchTasks.rejected,(state)=>{
            state.loading = false
            state.error = 'Failed to load Tasks'
          })

          .addCase(createTask.pending,(state)=>{
            state.loading = true
            state.error = null
          })

          .addCase(createTask.fulfilled,(state,action)=>{
            state.tasks.push(action.payload)
            state.loading = false
            state.error = null
          })
          .addCase(createTask.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload
          })

          .addCase(deleteTask.pending,(state)=>{
            state.loading = true
            state.error = null
          })

          .addCase(deleteTask.fulfilled,(state,action)=>{
            state.tasks = state.tasks.filter((task)=>task._id !== action.payload)
            state.loading = false
            state.error = null
          })

         .addCase(deleteTask.rejected,(state)=>{
            state.loading = false
            state.error = 'Failed to delete Task'
          })

          .addCase(updateTask.pending,(state)=>{
            state.loading = true;
            state.error = null
          })
          .addCase(updateTask.fulfilled,(state,action)=>{
            const index = state.tasks.findIndex((task)=>task._id === action.payload._id)

            if(index !== -1){
              state.tasks[index] = action.payload
            }
            state.loading = false;
            state.error = null
          })
         .addCase(updateTask.rejected,(state)=>{
            state.loading = false
            state.error = 'Failed to update Task'
          })

          .addCase(updateStatus.pending,(state)=>{
            state.loading = true
            state.error = null
          })

          .addCase(updateStatus.fulfilled,(state,action)=>{
             const task = state.tasks.find((task)=>task._id === action.payload._id)
             if(task){
                task.status = action.payload.status
             }
            state.loading = false
            state.error = null
         })

            .addCase(updateStatus.rejected,(state)=>{
            state.loading = false
            state.error = 'Failed to update Status'
          })


    }
})


export const {setSearch,setFilter,setSortBy} = taskSlice.actions
export default taskSlice.reducer