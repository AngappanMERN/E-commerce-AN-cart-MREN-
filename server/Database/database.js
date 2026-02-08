import mongoose from "mongoose";


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log('MongoDB Connect is successfully');
        
    } 
    catch (error) {
        console.log(`❌ MongoDB connecting Error ${error} ❌`);
        process.exit(1)
    }
}

export default connectDB;