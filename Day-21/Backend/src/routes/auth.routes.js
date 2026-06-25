const express = require('express')
const authRouter = express.Router() ;
const authControllers = require('../controllers/auth.controller')
const identifyUser = require('../middleware/auth.middleware')


authRouter.post("/register",authControllers.registerController)

authRouter.post("/login",authControllers.loginController)

authRouter.get("/get-me",identifyUser,authControllers.getMeController)



module.exports = authRouter






