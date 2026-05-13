const mongoose=require("mongoose");

const commentSchema= new mongoose.Schema({
    postID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post"
    },
    user:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    }

})

module.exports=mongoose.model("commentS",commentSchema);
