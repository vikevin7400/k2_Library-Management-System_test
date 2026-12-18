const express = require('express');
const { register, regForm, logForm, login, logout, dashboard } = require('../controller/userController');

const userRouter = express.Router()


userRouter.get("/",regForm)
userRouter.post("/register",register)

userRouter.get("/login",logForm)
userRouter.post("/login",login)
userRouter.get("/dashboard",dashboard)
userRouter.get("/logout",logout)

module.exports = userRouter