import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();


import connectDB from './db/index.js';

const startServer = async () => {
    try {
        await connectDB();
        app.listen(process.env.PORT, () => {

            console.log(`Server is running on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.log("Failed to start server", error);
        throw error;
    }
};
startServer();

// ; (async () => {
//     try {
//         await mongoose.connect(process.env.MONGODB_URI)
//         app.listen(process.env.PORT, () => {
//             console.log(`Server is running on port ${process.env.PORT}`);
//         })
//         console.log("Database connected successfully");
//     } catch (error) {
//         console.log("Database connection failed", error);
//         throw error;
//     }
// })()

