import { createConvo, getConvo } from "../controller/convoController.js";
import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";

const convoRouter = Router();

convoRouter.post('/:id', protect, createConvo)
convoRouter.get('/:id', protect, getConvo)
export default convoRouter
