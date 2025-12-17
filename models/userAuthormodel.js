const mongoose = require("mongoose")


// define users or  author schema

const userAuthorSchema = new mongoose.Schema({
    role:{
        type: String,
        required: true,
    },
    firstName :{
        type : String,
        required: true,
    },
    lastName :{
        type : String,
        required: true,
    },
    email : {
        type : String,
        required: true,
        unique:true
    },

    profileImageUrl: {
        type : String

    },

    isActive :{
        type : Boolean,
        default: true,
    },
},{"strict":"throw"})


//create model for user schema
const userAuthor =mongoose.model('userauthor',userAuthorSchema)

//exports
 module.exports=userAuthor;