import axios from "axios";

export const useAuth = () =>{
  const signIn = async (data)=>{
        try{
            const {username, password} = data

            const result = await axios.post(`/api/v1/auth/sign-in`,{username,password},{withCredentials:true})

           return result.data

        }catch (error) {
        throw new Error(error.response.data.error);
            }
          }
    
  const signUp = async(data)=>{
       try{
            const {name, username, password} = data

            const result = await axios.post(`/api/v1/auth/sign-up`,{name,username,password})

           return result.data

        }catch (error) {
        throw new Error(error.response.data.error);
            }
          }
   
  
   const getAllUsers = async()=>{
        try{

            const result = await axios.get(`/api/v1/auth`)

           return result.data

        }catch (error) {
        throw new Error(error.response.data.error);
    }
    }

    const getMe = async()=>{
        try{
            const result = await axios.get(`/api/v1/auth/me`, {withCredentials:true})
            return result.data
        }catch(error){
       if(error.response){
          console.log("Backend error message:", error.response.data.message);
       }
       else if(error.request){
         console.log("Backend error message:", error.request);
       }
       else{
        console.log("error", error.message)
       }
    }
    }
    const uploadProfile = async(profilePic)=>{
      try{
        const result = await axios.put(`/api/v1/auth/update-pic`,{profilePic})
        return result.data
      }catch(error){
       if(error.response){
          console.log("Backend error message:", error.response.data.message);
       }
       else if(error.request){
         console.log("Backend error message:", error.request);
       }
       else{
        console.log("error", error.message)
       }
    }
    }
  return {signIn, getAllUsers, getMe, uploadProfile, signUp}
}