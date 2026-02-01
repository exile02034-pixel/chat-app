import redisClient from "../config/redisConfig.js";

export const loginLimiter = async (username)=>{
    const LOGIN_LIMIT = parseInt(process.env.LOGIN_RATE_LIMIT)
    const LOGIN_REFRESH = parseInt(process.env.LOGIN_RATE_REFRESH)
    console.log(LOGIN_LIMIT, LOGIN_REFRESH)
    const key = `login_attempts:${username}`
    
    const attempts = await redisClient.get(key)
    if(attempts && parseInt(attempts) > LOGIN_LIMIT){
        return{
            allowed:false,
            message:"Too many failed attempts, Try again later"
        }
    }
    if(attempts){
        await redisClient.incr(key)
    }else{
        await redisClient.set(key, '1' ,'EX', LOGIN_REFRESH)
    }
    return{
        allowed:true,

    }
}

export const refreshLogin = async()=>{
    const key = `login_attempts:${username}`
    await redisClient.del(key)

}