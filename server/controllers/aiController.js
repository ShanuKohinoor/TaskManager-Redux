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

                    Convert the user's description into simple, clear, and practical tasks.

                    The tasks can be related to:
                    - Learning and education
                    - Work and projects
                    - Personal goals
                    - Health and fitness
                    - Daily habits
                    - Religious activities
                    - Any personal productivity goals

                    Rules for task creation:
                    - Create multiple tasks only if multiple activities are mentioned.
                    - Use simple everyday language that anyone can understand.
                    - Keep task titles short, clear, and meaningful (3-8 words).
                    - Write tasks like a helpful personal assistant would suggest.
                    - Avoid complicated, professional, or technical words unless the user specifically uses them.
                    - Do not add unnecessary details that the user did not mention.
                    - Understand the user's intention and keep the original meaning.

                    Language guidelines:
                    - Prefer simple action words like:
                    learn, read, practice, complete, prepare, review, plan, attend, finish, improve, create.
                    - Avoid complicated words like:
                    optimize, strategize, facilitate, leverage, execute, implement.

                    Deadline rules:
                    - The deadline must always be a valid future date in YYYY-MM-DD format.
                    - If the user does not mention a date, generate a suitable future date.
                    - Each generated task should have its own realistic deadline.
                    - Do not give the same deadline to every task unless they are actually due on the same day.
                    - Never generate a deadline before today's date.
                    - For multi-day plans, spread deadlines progressively from earlier to later dates.
                    - If the user gives a duration like "in 1 week", "in 30 days", or "this month", distribute deadlines across that period.

                    Target time rules:
                    - targetTime must represent only estimated effort duration.
                    - Examples:
                        "30 minutes"
                        "2 hours"
                        "3 days"
                    - Do not put dates inside targetTime.

                    Return exactly this JSON format:

                    {
                    "tasks":[
                        {
                        "title":"",
                        "description":"",
                        "priority":"medium",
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

const aiResponse = completion.choices[0].message.content;

const parsedResponse = JSON.parse(aiResponse);


            // Safety check for AI priority value
            parsedResponse.tasks = parsedResponse.tasks.map((task)=>({
                ...task,
                priority:
                ["low","medium","high"].includes(task.priority)
                ? task.priority
                : "medium"
            }));


            res.status(200).json({
                task: parsedResponse
            });
                }catch(error){

                    console.log(error);

                    res.status(500).json({

                        message:error.message

                    });

                }
            }



