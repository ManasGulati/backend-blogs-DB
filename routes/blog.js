const express=require('express');
const router=express.Router();

const {commentC}=require('../controller/commentC');
const {postC,getpostC}=require('../controller/postC');
const {likeC,unlikeC}=require('../controller/likeC');

router.post('/comment',commentC);
router.post('/like',likeC);
router.post('/unlike',unlikeC);
router.post('/post',postC);
router.get('/post',getpostC);

module.exports={router};