import jwt from 'jsonwebtoken'
import { JWT_EXPIRES_IN, JWT_SECRET } from '../config/envConfig.js'

export const generateToken = (userId)=>{
    const payload ={id:userId};
    const token = jwt.sign(payload, JWT_SECRET, {expiresIn:JWT_EXPIRES_IN});
    return token
}