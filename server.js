const exp = require("express")
require('dotenv').config();//process.env
const app = exp()
app.use(exp.json());
require('dotenv').config(); //process.env

// const port = process.env.PORT || 3000;
const port = 3000;

const mongoose = require("mongoose");
const userApp = require("./APIS/userApi");
const authorApp = require("./APIS/authorApi");
const adminApp = require("./APIS/adminApi");
const cors = require("cors")
app.use(cors())


mongoose.connect(process.env.DBURL).
then(()=>{
    app.listen(port,()=>console.log(`server listening on port ${port}...`))
    console.log("DB connection success")
}).
catch(err=>console.log("error in db",err))

//body parsar middleware
app.use(exp.json())
//connet API routes
app.use("/user-api",userApp)
app.use("/admin-api",adminApp)
app.use("/author-api",authorApp)

//error handler
app.use((err,req,res,next)=>{
    console.log("err object in express error handler :",err)
    
    res.send({message:err.message})
})