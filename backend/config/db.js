import mongoose from "mongoose";
import { DB_NAME } from "../../contants.js";

export const connectDB = async () => {
    try {
        const response = await mongoose.connect(`${process.env.DB_URI}${DB_NAME}`)
        console.log(`Conneted successfully ${response.connection.host}`)
    } catch (error) {
        console.log("Error connecting to the database", error.message)
        process.exit(1)
    }
}