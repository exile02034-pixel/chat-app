import Convo from "../model/convoModel.js";

export const createConvoService = async({userId, receiverId})=>{
    if(!userId || !receiverId){
        throw new Error("CONVERSATION ID IS MISSING")
    }
    const convoId = [String(userId), String(receiverId)].sort().join("_");
    
    const existingConvo = await Convo.findOne({
        convoId: convoId,
    })
    if(existingConvo){
        return existingConvo
    }
    const convo = await Convo.create({
        convoId: convoId,
        participants:[userId, receiverId],
        lastMessage:null
    })

    if(!convo){
        throw new Error("Unable to create conversation")
    }

    return convo
}

export const getConvoService = async({userId, receiverId})=>{
      if(!userId&& !receiverId){
        throw new Error("CONVERSATION ID IS MISSING")
    }

    const convoId = [String(userId), String(receiverId)].sort().join("_");
    const convo = await Convo.findOne({
        convoId:convoId
    }).populate("participants" ,"name username profilePic")


    if(!convo){
        throw new Error("Conversation doesn't exist")
    }

    return convo
}