import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
import taskRoutes from "./routes/taskRoutes.js"

dotenv.config()


const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

// Test API
app.get("/", (req, res) => {
    res.send("SmartTask Backend is running 🚀");
});

app.use('/api/tasks',taskRoutes)

// Server
const PORT = process.env.PORT || 5000;        

const startServer = async ()=>{          //Start server
    await connectDB()                    // wait for MongoDB connection

    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
}

startServer()
