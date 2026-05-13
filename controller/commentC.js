const Post=require('../models/postM');
const commentS=require('../models/commentM');

const commentC=async(req,res)=>{
    try {
        const {postID,user,body}=req.body;
        const comment=new commentS({
            postID,user,body
        });
        const save=await comment.save();

        const updated=await Post.findByIdAndUpdate(postID,{$push: {comments:save._id}},{new:true}).populate("comments").exec();

        res.status(200).json({
            message: "Comment added successfully",
            data:updated
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
       
    }
};

module.exports={commentC};

