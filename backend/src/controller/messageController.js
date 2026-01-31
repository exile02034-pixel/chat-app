import Message from "../model/messageSchema.js";
import { createMessageService, getMessageService } from "../service/messageService.js";

export const createMessage = async(req, res)=>{
    try{
        

        const{id:receiverId} = req.params
        const userId = req.user._id
        const {text} = req.body


        const result = await createMessageService({userId:userId, 
            receiverId:receiverId, 
            text:text
        })
        return res.status(201).json({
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

export const getMessage = async(req, res)=>{
    try{
        const{id:receiverId} = req.params
        const{cursor, limit } = req.query
        const userId = req.user._id
        const result = await getMessageService({userId:userId, receiverId:receiverId, cursor, limit})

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