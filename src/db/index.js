import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
    try {
      const connectionInstance =   await mongoose.connect(process.env.MONGODB_URI);    
        console.log("Database connected successfully");
        console.log("test",connectionInstance.connection.host);

    } catch (error) {
        console.log("Database connection failed", error);
        throw error;
    }  
};
export default connectDB;