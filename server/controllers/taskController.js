import Task from "../models/Task.js";


export const getTasks = async(req,res)=>{
    try{
       const tasks = await Task.find()
       res.status(200).json(tasks)
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

// Save Created new task
export const createTask = async(req,res)=>{
    try{
       const {title,description,priority,deadline,targetTime,category} = req.body;
       const task =  await Task.create({
         title,
         description,
         priority,
         deadline,
         targetTime,
         category
       })
       res.status(201).json(task)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteTask = async (req,res)=>{
    try{

      const id = req.params.id;

      const task = await Task.findByIdAndDelete(id);

      if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
      }

      res.status(200).json({
        message:"Task deleted successfully"
      });

    }catch(error){

        res.status(500).json({
          message:error.message
        });

    }
}



export const updateTask = async(req,res)=>{
    try{
         const id = req.params.id;

         const task = await Task.findByIdAndUpdate(
        id,
        req.body,
        { new:true }      // eventhough we update by default mongoose retiurn old document.To avoid that write like this
    )

    if(!task){
        return res.status(404).json({
            message:'Task not found'
        })
    }
    res.status(200).json(task)

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
    
}