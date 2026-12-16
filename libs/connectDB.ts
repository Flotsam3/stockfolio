import mongoose from "mongoose";
import { logServerError } from "./logServerError";

let isConnected = false;

mongoose.connection.on("error", (error) => {
    logServerError("Mongoose connection error", error);
});

export const connectDB = async () => {
    if (isConnected) return ("Already connected to the db!")
    try {
        await mongoose.connect(process.env.MONGO_URL || "", {
            dbName: process.env.DATABASE
        });
        isConnected = true;
    } catch (error) {
        logServerError("Connect to MongoDB failed", error);
    }
};
