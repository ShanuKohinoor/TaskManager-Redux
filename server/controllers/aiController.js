import { Groq } from "groq-sdk";
import Task from "../models/Task.js";

const groq = new Groq({
    apiKey:process.env.GROQ_API_KEY
})

// Generate new task
export const generateTask= async(req,res)=>{
    try{
        const {prompt} = req.body;

        if(!prompt){
           return res.status(400).json({
                message:'Please provide task description'
            })
        }
         //  To get current date
        const today = new Date().toISOString().split("T")[0];

        const completion = await groq.chat.completions.create({
            messages:[
                {
                    role:'system',
                    content:
                    `
                    Today's date is ${today}.

                    You are an AI productivity assistant.

                    Convert the user's description into actionable tasks.

                    Rules:
                    - Create multiple tasks only if multiple activities are mentioned.
                    - The deadline must always be a valid future date in YYYY-MM-DD format.
                    - If the user does not mention a date, generate a suitable future date.
                    - Each generated task should have its own realistic deadline.
                    - Do not give the same deadline to every task unless they are actually due on the same day.
                    - Never generate a deadline before today's date.
                    - For multi-day plans, spread deadlines progressively from earlier to later dates.
                    - targetTime must represent estimated effort duration only.
                    - targetTime examples:
                           "30 minutes"
                           "2 hours"
                           "3 days"
                    - Do not put dates inside targetTime.
                    - If the user gives a duration like "in 1 week", "in 30 days", or "this month", distribute deadlines across that period.
                    - Return exactly this JSON format:

                    {
                    "tasks":[
                    {
                        "title":"",
                        "description":"",
                        "priority":"",
                        "targetTime":"",
                        "deadline":"YYYY-MM-DD",
                        "category":""
                    }
                    ]
                    }

                    Priority must be only:
                    low, medium, high.

                    Return ONLY JSON.
                    `
                },

                {
                    role:"user",
                    content:prompt
                }
            ],
             model:"llama-3.1-8b-instant"
        })

        const aiResponse =
        completion.choices[0].message.content;



        res.status(200).json({

            task: JSON.parse(aiResponse)

        });


    }catch(error){

        console.log(error);

        res.status(500).json({

            message:error.message

        });

    }
}



// //Save generated tasks

// export const saveGeneratedTask = async(req,res)=>{
//     try{
//         const {tasks} = req.body;

//         if(!tasks || tasks.length === 0){
//             return res.status(400).json({
//                 message: 'No tasks Provided'
//             })
//         }

//         const tasksToSave = tasks.map((task)=>{
//             return {
//                 title: task.title,
//                 description: task.description,
//                 priority: task.priority.toLowerCase(),
//                 deadline:task.deadline,
//                 targetTime:task.targetTime,
//                 category: task.category,
//                 user: req.user.id
//             }
//         })

//         const savedTask = await Task.insertMany(tasksToSave)

//         res.status(201).json({
//             message:'AI tasks saved successfully',
//             tasks: savedTask
//         })

//     }catch(error){
//        res.status(500).json({
//         message: 'Task save failed'
//        })
//     }
// }