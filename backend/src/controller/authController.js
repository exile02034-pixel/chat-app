import { getAllUsersService, signInService, signUpService, updatePicService } from "../service/authService.js"; 
import { generateToken } from "../helper/generateToken.js";
import { loginLimiter } from "../middleware/loginLimiterMiddleware.js";
import redisClient from "../config/redisConfig.js";
import User from "../model/userModel.js";
import { emailQueue } from "../../jobs/queue/emailQueue.js";
export const signUp = async(req, res)=>{
    try{
        const {name, username, password} = req.body

        const userData ={
            name,
            username,
            password
        }
        const result = await signUpService(userData)
        await emailQueue.add(
            "sendWelcomeEmail",
            {
                to: username, 
                subject: "Welcome",
                text: "Thanks for using our app",
            },
            {
                attempts: 3,
                backoff: {
                type: "exponential",
                delay: 2000,
                },
            }
            );
        return res.status(201).json(result)
    }catch(err){
        return res.status(400).json({
            success:false,
            error:err.message
        })
    }
}

export const signIn = async(req, res)=>{
    try{
        const {username, password} = req.body
        const user={
            username,
            password
        }
        const limiter = await loginLimiter(user.username)
        if(!limiter.allowed){
            return res.status(429).json({message:limiter.message})
        }
        const result = await signInService(user)
        const token =  result.token
        res.cookie('jwt',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV ==='production',
            sameSite:"strict",
            maxAge:
            parseInt(process.env.JWT_COOKIE_EXPIRES_IN) *
            24 *
            60 *
            60 *
            1000,
        });
        return res.status(200).json({
            success:true,
            user:{
                _id:result.user._id,
                name:result.user.name,
                username:result.user.username,
                profilePic:result.user.profilePic
            }})
    }catch(err){
        return res.status(400).json({
            success:false,
            error:err.message
        })
    }
}
export const updatePic = async(req, res)=>{
    try{
        const {profilePic} = req.body
        const id = req.user._id

        const result = await updatePicService(profilePic, id)
        await redisClient.del(`user/${id}`)
        return res.status(200).json({
            success:true,
            result
        })
    }catch(err){
        return res.status(400).json({
            success:false,
            error:err.message
        })
    }
}

export const getAllUsers = async (req, res)=>{
    try{
        const userId = req.user._id
        const result = await getAllUsersService(userId)

        return res.status(200).json({
            success:true,
            result
        })
    }catch(err){
        return res.status(400).json({
            success:false,
            error:err.message
        })
    }
}

export const getMe = async(req, res)=>{
    try{
        const userId = req.user._id
        const cachedKey = `user/${userId}`
        const cachedUser = await redisClient.get(cachedKey)

        if(cachedUser){
          return res.status(200).json({
            success:true,
            user : JSON.parse(cachedUser),
            source:"cached"
          })
        }

        const user = await User.findById(userId).select("-password")

        await redisClient.set(cachedKey, JSON.stringify(user), 'EX', 3600)

        return res.status(200).json({
          success:true,
          user,
          source:"db"
        })
    }catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
}
