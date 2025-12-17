const userauthor = require("../models/userAuthormodel")

async function createuserOrauthor(req,res) {
    //business logic for both user or author
    //get user or author form req obj
    const newuserauthor = req.body;
    // console.log(userauthor)
    const userInDb=await userauthor.findOne({email:newuserauthor.email});
     //if user or author exist
     if(userInDb!=null){
        //check with role
        if(newuserauthor.role===userInDb.role){
            res.status(200).send({message:newuserauthor.role,payload:userInDb})
        }
        else {
            res.status(200).send({message:"invaild role"})
        }
     }
     else{
        let newuser=new userauthor(newuserauthor);
        let newuserorauthorDoc = await newuser.save();
        res.status(201).send({message:newuserorauthorDoc.role,payload:newuserorauthorDoc })
     }
}

module.exports = createuserOrauthor;