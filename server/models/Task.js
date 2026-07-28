import mongoose from "mongoose";



const taskSchema= new mongoose.Schema({
    title:{
       type:String,
       required:true
    },
    description:{
       type:String,
       default: ''
    },
    status:{
        type:String,
        enum:['completed','pending'],
        default:'pending'
    },
    priority:{
        type: String,
        enum:['low','medium','high'],
        default:'medium'
    },
    deadline:{
        type: Date,
    },
    targetTime:{
        type: String,
        default:''
    },
    category:{
        type:String,
        default:'General'
    },
    //Store user of the task
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamps:true
})

export default mongoose.model('Task',taskSchema)