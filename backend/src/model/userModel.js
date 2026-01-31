import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
    profilePic:{
        type:String
    },
    isOnline:{
        type:Boolean,
        default:false
    }
})

const User =  mongoose.model('User', userSchema)

export default User;