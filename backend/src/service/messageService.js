import Message from '../model/messageSchema.js'
import { createConvoService, getConvoService } from './convoService.js';
export const createMessageService = async({userId, receiverId, text,})=>{
    if(!userId && !receiverId){
        throw new Error("ID MISSING")
    }

    const convo = await createConvoService({userId:userId, receiverId:receiverId});
    

    const message = await Message.create({
        convoId:convo._id,
        senderId:userId,
        text
    })

    convo.lastMessage = message._id
    await convo.save()
    if(!message){
        throw new Error("Failed to create message")
    }

    const fullMessage = await Message.findById(message._id)

    if(!fullMessage){
        throw new Error("Failed to create message")
    }

    return fullMessage
}

export const getMessageService = async({userId, receiverId, cursor=null, limit =20})=>{
    const limitNumber = parseInt(limit)

      if(!userId && !receiverId){
        throw new Error("ID MISSING")
    }

    const convo = await createConvoService({userId:userId, receiverId:receiverId})
    const query ={
        convoId:convo._id
    }
    if(cursor){
        query.createdAt = {$lt: new Date(cursor)}
    }
    const messages = await Message.find(query)
    .sort({createdAt: -1})
    .limit(limitNumber + 1)
    
    const hasMore = messages.length > limitNumber;

    if(hasMore){
        messages.pop();
    }
   

    return {
        convo,
        messages:messages.reverse(),
        pagination:{
             nextCursor: hasMore ? messages[0].createdAt : null,
             hasMore,   
             limit: limitNumber,
        }
    }
}