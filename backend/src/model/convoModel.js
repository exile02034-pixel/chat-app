import mongoose from "mongoose";

const convoSchema = new mongoose.Schema({
    convoId:{
        type:String,
        required:true
    },
    participants:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    ],
    lastMessage:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Message"
    }
},{timestamps:true})

    convoSchema.index({ participants: 1 });
    const Convo = mongoose.model('Convo', convoSchema)

    export default Convo;
