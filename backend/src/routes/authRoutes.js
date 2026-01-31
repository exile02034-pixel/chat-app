import { Router } from "express";
import { signIn, signUp, updatePic, getAllUsers, getMe } from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const authRouter = Router();

authRouter.post('/sign-up', signUp)
authRouter.post('/sign-in', signIn)
authRouter.put('/update-pic', protect, updatePic)
authRouter.get('/', protect, getAllUsers)
authRouter.get('/me', protect, getMe)

export default authRouter