const express = require('express')
const cookieParser = require('cookie-parser')


//Routers
const authRouter = require('./routes/auth.routes')
const postRouter = require('./routes/post.routes')
const followRouter = require('./routes/follow.routes')

const app = express()
app.use(express.json())
app.use(cookieParser())


//Connected to app
app.use("/api/auth",authRouter)
app.use("/api/post",postRouter)
app.use("/api/user",followRouter)


module.exports = app 
