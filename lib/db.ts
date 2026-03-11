import mongoose from "mongoose"

const MONGO_URI = process.env.MONGODB_URI!

export async function connectedDB(){
    try {
        await mongoose.connect(MONGO_URI)
        console.log("MongoDb connected")
    } catch (error) {
        console.error("MOngoDB connection error:", error)
    }
}