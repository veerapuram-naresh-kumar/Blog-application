const mongoose=require("mongoose");

//create authordata schema 
const authorDataschema = new mongoose.Schema({
    nameOfAuthor :{
        type:String,
        requird:true,
    },
    email:{
        type:String,
        requird:true,
    },
    profileImageUrl:{
         type:String,
         requird:true, 
    }

},{"strict":"throw"})
//create usercomments schema
const usercommentsschema= new mongoose.Schema({
    nameFfUser:{
    type:String,
    required:true,
    },
    comments: {
    type :String,
    required:true,
    }
},{"strict":"throw"})

//create article schema
const articelschema=new mongoose.Schema({
   authorData: {
   type:authorDataschema,
   },
   articleId :{
    type: String,
    required:true,
   },
   title :{
    type: String,
    required:true,
   },
   category :{
    type: String,
    required:true,
   },
   content:{
    type:String,
    required:true,
   },
   dateOfCreation :{
    type:String,
    required:true,
   } ,
   dateOfModification:{
    type:String,
    required:true,
   },
    isArticleActive:{
    type : Boolean,
    required:true
   },
   comments:[usercommentsschema],
  
},{"strict":"throw"})

//create model for articel
const Article =mongoose.model('article',articelschema);
//export module

module.exports=Article;