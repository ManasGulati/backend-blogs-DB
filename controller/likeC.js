const likeS=require('../models/likeM');
const Post=require('../models/postM');


const likeC=async(req,res)=>{
    try {
        const {postID,user}=req.body;
        const like=new likeS({
            postID,user
        });
        const save=await like.save();

        const updated=await Post.findByIdAndUpdate(postID,{$push: {likes:save._id}},{new:true}).populate("likes").exec();

        res.status(200).json({
            message: "liked",
            data:updated
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
       
    }
};

const unlikeC=async(req,res)=>{
    try {
        const {likeID}=req.body;
        
        const del=await likeS.findByIdAndDelete({_id:likeID});

        const updated=await Post.findByIdAndUpdate(del.postID,{$pull: {likes:del._id}},{new:true}).populate("likes").exec();

        res.status(200).json({
            message: "unliked",
            data:updated
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
       
    }
};

module.exports={likeC,unlikeC};

