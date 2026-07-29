import { useDispatch } from "react-redux";
import { useState } from "react";
import { createTask,updateTask } from "../features/tasks/taskSlice";

export default function TaskForm({closeForm,editTask}){
     const [task,setTask] = useState(
        editTask || {
        title:'',
        description:'',
        priority:'medium',
        deadline:'',
        targetTime:'',
        category:'General'
     })


     const dispatch = useDispatch()
     const handleSubmit = ()=>{
        if(!task.title.trim()) return
           
        if(editTask){
            // update task
            dispatch(updateTask({
                id:editTask._id,
                updatedTask:task
            }))
        } else {
            // create task
        dispatch(createTask(task))
        }
        setTask({
            title:'',
            description:'',
            priority:'medium',
            deadline:'',
            targetTime:'',
            category:'General'
        })
        closeForm()
     }

     const inputValue ="w-full bg-[#d0c4ff] border-2 border-[#b09eff] rounded-lg px-4 py-2.5 text-sm font-medium text-[#1a1843] placeholder-[#1a1843]/60 focus:outline-none focus:bg-[#c4b5ff] transition-all"

    return(
        <div className="bg-[#f2effe] border-2 border-[#b09eff] rounded-2xl p-4 sm:p-6 w-full sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-4 text-left font-sans">
            <h2 className="font-bold text-[#1a1843] text-lg text-center">{editTask? 'Edit Task' : 'New Task'}</h2>
            
            <div className="flex flex-col gap-1">

                <input 
                    value={task.title} 
                    placeholder="Add New Task"
                    onChange={(e)=>setTask({
                        ...task,title:e.target.value
                     }
                    )}
                    className={inputValue}
                />
            </div>

            <div className="flex flex-col gap-1">
                <textarea
                value={task.description} 
                placeholder="Description"
                onChange={(e)=>setTask({
                  ...task,description:e.target.value
                })}
                className={inputValue}
              />
            </div>

            <div>
                <select 
                value={task.priority}
                onChange={(e)=>setTask({
                    ...task,priority:e.target.value
                })}
                className={inputValue}
                >
                    <option value="">Select Priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <div>
                <input
                type="date"
                value={task.deadline}
                placeholder="Deadline"
                onChange={(e)=>setTask({
                    ...task,deadline:e.target.value
                })}
                className={inputValue}
               />
            </div>

            <div>
                <input
                value={task.targetTime}
                placeholder="Target time"
                onChange={(e)=>setTask({
                    ...task,targetTime:e.target.value
                })}
                className={inputValue}
                />
            </div>

            <div>
                <input
                value={task.category}
                placeholder="Category"
                onChange={(e)=>setTask({
                    ...task,category:e.target.value
                })}                
                className={inputValue}
                />
            </div>


            <button 
                onClick={handleSubmit}
                className="w-max bg-[#7c3aed] self-center hover:bg-[#6d28d9] text-white text-sm font-bold px-5 py-2.5 rounded-lg border border-[#5b21b6] transition-colors shadow-sm mt-1"
            >
                {editTask? 'Edit' : 'Add New Task'}
            </button>
        </div>
    )
}