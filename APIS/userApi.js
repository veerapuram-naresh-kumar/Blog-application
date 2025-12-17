const exp= require("express")
const userApp = exp.Router();
// const userAuthor = require("../models/userAuthormodel")
//API
const expressasynchandlers = require("express-async-handler")
const createuserOrauthor=require("./createuserOrauthor")

userApp.post("/user",expressasynchandlers(createuserOrauthor))

module.exports=userApp