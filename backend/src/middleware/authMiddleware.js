import jwt from 'jsonwebtoken'
import User from '../model/userModel.js'

export const protect = async(req, res, next)=>{
    try{
        const token = req.cookies.jwt
        if(!token){
            return res.status(401).json({
                message:"Unathorized User"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");
        if(!user){
            return res.status(401).json({
                message:"Unathorized User"
            })
        }
        req.user = user
        next();
    }catch(err){
        return res.status(401).json({
            error:err.message
        })
    }
}