import { Server } from "socket.io";
import User from "../model/userModel.js";
import redisClient from "../config/redisConfig.js";
let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  io.on("connection", async (socket) => {
    console.log("New client connected", socket.id);
    const {userId} = socket.handshake.query
    const key = `online:${userId}`

    await redisClient.set(key, 'true', {EX:60})
    await User.findByIdAndUpdate(userId,{isOnline:true})

    io.emit('update-online-users', await getOnlineUserIds())

    socket.on('heartbeat', async()=>{
      await redisClient.set(key, 'true', {EX:60})
    })
  
    socket.on("joinRoom", (convoId) => {
      socket.join(convoId);
      console.log(`Socket ${socket.id} joined room ${convoId}`);
    });

    socket.on("sendMessage", ({ convoId, message }) => {
          console.log("sendMessage received on server:", { convoId, message }); 
      socket.to(convoId).emit("receiveMessage", message);
      
    });

    socket.on("disconnect", async () => {
      await redisClient.del(key)
      await User.findByIdAndUpdate(userId, {isOnline:false})
      io.emit('update-online-users', await getOnlineUserIds())
      console.log("Client disconnected", socket.id);
    });
  });
};

export const getOnlineUserIds = async()=>{
  const keys = await redisClient.keys('online:*')
  return keys.map((k)=> k.split(':')[1]);
}

export const getIo = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};
