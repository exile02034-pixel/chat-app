import { Router } from "express";
import { createMessage, getMessage } from "../controller/messageController.js";
import { protect } from "../middleware/authMiddleware.js";
const messageRouter = Router()

messageRouter.post('/:id', protect, createMessage)
messageRouter.get('/:id', protect, getMessage)



export default messageRouter

