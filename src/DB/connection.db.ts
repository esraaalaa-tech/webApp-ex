import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async (): Promise<void> => {
    try {
        const DB_URI = process.env.MONGO_URI;

        if (!DB_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(DB_URI, {
            serverSelectionTimeoutMS: 10000
        });
        console.log("Database Connected Successfully 🚀");

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("Connection Failed:", error.message);
        }

        process.exit(1);
    }
};