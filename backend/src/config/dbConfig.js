import mongoose from 'mongoose'
import { DB_URI } from './envConfig.js';
const connectDatabase = async ()=>{
    try{
        await mongoose.connect(DB_URI)
        console.log("Database connected successfully")
    }catch(err){
        console.log("Database connection failed", err);
        exit(1);
    }
}

export default connectDatabase