        import Task from "../models/Task.js";


        export const getTasks = async(req,res)=>{
            try{
                //Get logged in user from JWT
                const userId = req.user.id
                
                // Fetch only tasks belongs to this user
            const tasks = await Task.find({
                user:userId
            })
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

                    const {
                        title,
                        description,
                        priority,
                        deadline,
                        targetTime,
                        category
                    } = req.body;


            const userId = req.user.id;       // This user will come from req.user = decoded


        // Check duplicate task for same user
        const existingTask = await Task.findOne({
            title: {
                $regex: `^${title.trim()}$`,
                $options: "i"
            },
            user: userId
        });


        if(existingTask){

            return res.status(409).json({
                message:"Task already exists"
            });

        }

        const task = await Task.create({

            title: title.trim(),
            description,
            priority: priority || "medium",
            deadline,
            targetTime,
            category,
            user:userId

        });


        res.status(201).json(task);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
}

       // To delete task
        export const deleteTask = async (req,res)=>{
            try{

            const id = req.params.id;

            // Delete only if task ID belongs to logged-in user
            const task = await Task.findOneAndDelete({
                _id : id,
                user: req.user.id
            });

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


      // To update task
        export const updateTask = async(req,res)=>{
            try{
                const id = req.params.id;

                const task = await Task.findOneAndUpdate({
                    _id :id,
                    user:req.user.id
                },
                req.body,
                { returnDocument:"after" }      // eventhough we update by default mongoose return old document.To avoid that write like this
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