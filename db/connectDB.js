import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect('mongodb://localhost:27017/userAuth',{})
        console.log("Database Connected")
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}