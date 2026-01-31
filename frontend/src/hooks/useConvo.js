import axios from "axios";

export const useConvo = ()=>{

    const getConvo = async({id, cursor = null, limit = 10})=>{
        try{
            if(!id){
                throw new Error("Id is missing")
            }
            const result = await axios.get(`/api/v1/message/${id}`,{
                params:{cursor,limit}
            })
            return result.data
        }catch (error) {
        throw new Error(error.response?.data?.error || error.message);
    }
    }

    const createConvo = async(id)=>{
        try{ 
            
            if(!id){
                throw new Error("Missing id")
            }
            const result = await axios.post(`/api/v1/convo/${id}`)
            return result.data
        }catch (error) {
        throw new Error(error.response.data.error);
    }
    }

    const sendMessage = async({text, id})=>{
        try{
            
            if(!text || !id){
                throw new Error("Please fill all the fields")
            }
            const result = await axios.post(`/api/v1/message/${id}`, {text})
            return result.data
        }catch (error) {
        throw new Error(error.response.data.error);
    }
    }
    return {getConvo, sendMessage, createConvo}
}