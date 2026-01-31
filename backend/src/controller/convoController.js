import { createConvoService, getConvoService } from "../service/convoService.js";

export const createConvo = async(req, res)=>{
    try{
        const{id:receiverId} = req.params
        const userId = req.user._id
        const result = await createConvoService({
            userId:userId,
            receiverId:receiverId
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

export const getConvo = async(req, res)=>{
    try{
        const {id:receiverId} =req.params
        const userId = req.user._id

        const result = await getConvoService({
            userId:userId,
            receiverId:receiverId
        })

       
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