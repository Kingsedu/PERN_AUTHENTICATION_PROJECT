import express, {Router} from 'express'
import { registerUser, loginUser, getUserProfile, logOut } from '../controller/user.controller'
import { protectedMiddleware } from '../middleware/user.middleware'
const router = Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/profile', protectedMiddleware, getUserProfile)
router.post('/logout', logOut)
export default router