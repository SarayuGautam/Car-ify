import { Router } from 'express'
import {
  getMe,
  loginUser,
  logoutUser,
  registerUser,
} from '../controllers/authController.js'

const authRouter = Router()

authRouter.post('/register', registerUser)
authRouter.post('/login', loginUser)
authRouter.post('/logout', logoutUser)
authRouter.get('/me', getMe)

export default authRouter
