import "dotenv/config";

import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import taskRoutes from "./routes/taskRoutes.js"
import authRoutes from "./routes/authRoutes.js"

import aiRoutes from "./routes/aiRoutes.js";





const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin:[
        "http://localhost:5173",
        "https://task-manager-redux-jet.vercel.app"
    ],
    credentials:true
}));

// Test API
app.get("/", (req, res) => {
    res.send("SmartTask Backend is running");
});

app.use('/api/tasks',taskRoutes)
app.use('/api/auth',authRoutes)
app.use( '/api/ai',aiRoutes);
// Server
const PORT = process.env.PORT || 5000;        

const startServer = async ()=>{          //Start server
    await connectDB()                    // wait for MongoDB connection

    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
}

startServer()
