const mongoose=require("mongoose");

const postSchema= new mongoose.Schema({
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
    },
    likes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"likeS"
    }],
    comments:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"commentS"
    }],

})

module.exports=mongoose.model("Post",postSchema);
