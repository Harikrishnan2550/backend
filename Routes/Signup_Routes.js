import express from 'express'
import { getSignup,addSignup,loginUser, getUserById } from '../Controllers/Signup_controller.js'


const signupRoute = express.Router()

signupRoute.post('/signup', addSignup)
signupRoute.post('/login', loginUser)

signupRoute.get('/signup', getSignup)
signupRoute.get('/signup/:id',getUserById)

export default signupRoute;