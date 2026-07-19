// db.js used for connecting backend  with MongoDB atlas


import  mongoose  from "mongoose";

const connectDB = async ()=>{
 try{
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected',conn.connection.host);
    
 }catch(error){
    console.log('MongoDB connection failed',error.message);  
    process.exit(1)  
 }
}

export default connectDB