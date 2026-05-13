const mongoose=require("mongoose");

const likeSchema= new mongoose.Schema({
    postID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post"
    },
    user:{
        type:String,
        required:true
    },

})

module.exports=mongoose.model("likeS",likeSchema);
