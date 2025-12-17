const exp= require("express")
const  adminApp = exp.Router();


//API

adminApp.get("/",(req,res)=>{
    res.send({message:"from admin Apii"})
})

module.exports=adminApp