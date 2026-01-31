import cloudinary from "../config/cloudinaryConfig.js";
import { generateToken } from "../helper/generateToken.js";
import User from "../model/userModel.js";
import bcrypt from 'bcrypt'

export const signUpService = async(data)=>{
    const {name, username, password} = data
    if(!name && !username && !password){
        throw new Error("Please fill all the fields")
    }
    const existingUser = await User.findOne({username})
    if(existingUser){
        throw new Error("Username already exists")
    }
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const user = new User({
        username,
        name,
        password:hashedPassword
    })
    const result = await user.save()
    return {
        user:{
            id:result._id,
            name:result.name,
            username:result.username
        }
    }
}

export const signInService = async(data)=>{
    const {username, password} = data

    if(!username && !password){
        throw new Error('Fill all the fields')
    }
    const existingUser = await User.findOne({username})
    if(!existingUser){
        throw new Error("Username doesn't exist")
    }

    const isMatch = await bcrypt.compare(password, existingUser.password)
    if(!isMatch){
        throw new Error("Invalid credentials")
    }
    const token = generateToken(existingUser._id)
    return{
        user:{
            _id:existingUser._id,
            name:existingUser.name,
            username:existingUser.username,
            profilePic:existingUser.profilePic
        },
        token
    }
}

export const updatePicService = async(profilePic, id) =>{
    if(!profilePic){
        throw new Error("Profile is missing")
    }

    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    const updatedUser = await User.findByIdAndUpdate(id, 
        {profilePic:uploadResponse.secure_url},
        {new:true}
    ).select('-password -updatedAt -createdAt')

    return updatedUser
}

export const getAllUsersService = async(userId)=>{

    const result = await User.find({_id:{$ne:userId}}).select('-password -createdAt -updatedAt')


    return result
}