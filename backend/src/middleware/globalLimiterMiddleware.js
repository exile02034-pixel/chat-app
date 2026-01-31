import redisClient from "../config/redisConfig.js";

export const globalLimiter = async(req, res, next)=>{
    try{
        let ip = req.ip;
            if (ip.startsWith("::ffff:")) {
            ip = ip.substring(7); 
            }
        const key = `rate_limit:${ip}`;
        const current = await redisClient.incr(key)

        if(current === 1){
            await redisClient.expire(key , process.env.GLOBAL_REFRESH_LIMIT)
        }

        if(current > process.env.RATE_LIMIT){
            return res.status(429).json({
                success:false,
                error:"Too many request, Please try again later"
            })
        }
        next();
    } catch (error) {
   
    console.error("Rate limiter error:", error);
    next();
  }
}