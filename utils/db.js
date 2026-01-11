import mongoose from "mongoose";

async function ConnectDB() {
    
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log("Succcesfully Connected to Database!!")
    } catch (error) {
        console.log("Failed to connect with the Database",error);
    }
}
export default ConnectDB;
