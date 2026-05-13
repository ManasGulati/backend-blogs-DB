const {commentS}=require('../models/commentM');
const {likeS}=require('../models/likeM');
const Post=require('../models/postM');

const postC=async(req,res)=>{
    try {
        const {user,body}=req.body;
        const post=new Post({
            user,body
        });
        const save=await post.save();

        res.status(200).json({
            message: "Post added successfully",
            data:save
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        }) 
    }
};

const getpostC=async(req,res)=>{
    try {
        const save=await Post.find({}).populate("likes").populate("comments").exec();

        res.status(200).json({
            message: "here are all the posts",
            data:save
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        }) 
    }
};

module.exports={postC,getpostC};

