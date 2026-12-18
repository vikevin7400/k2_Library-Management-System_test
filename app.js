const express = require('express');

const session = require('express-session');
const methodOverride = require('method-override');
const userRouter = require('./router/userRouter');
const { connectDB } = require('./db');
const bookRouter = require('./router/bookRouter');





const app = express()
connectDB()
app.set("view engine","ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))
app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))


app.use("/",userRouter)
app.use("/",bookRouter)
app.listen(4000,()=>{
    console.log("running..");
    
})