import express from 'express'
import { globalLimiter } from './middleware/globalLimiterMiddleware.js'
import { PORT } from './config/envConfig.js'
import connectDatabase from './config/dbConfig.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import http from 'http'
import { initSocket } from './helper/socket.js'
//routers
import authRouter from './routes/authRoutes.js'
import convoRouter from './routes/convoRoutes.js'
import messageRouter from './routes/messageRoutes.js'

const app = express();
const server =http.createServer(app);

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ limit: "5mb", extended: true }));
app.use(cookieParser()); 
app.use(globalLimiter);

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/convo', convoRouter)
app.use('/api/v1/message', messageRouter)

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

initSocket(server)

server.listen(PORT, ()=>{
    connectDatabase();

    console.log(`Server is running on http://localhost:${PORT}`)
})


