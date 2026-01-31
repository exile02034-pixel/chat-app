import mongoose, { mongo } from "mongoose";

const messageSchema = new mongoose.Schema({
    convoId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Convo',
        required:true
    },
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    text:{
        type:String,
        required:true
    }
},{timestamps:true})

messageSchema.index({ conversationId: 1, createdAt: 1 });

const Message = mongoose.model('Message', messageSchema)

export default Message;

