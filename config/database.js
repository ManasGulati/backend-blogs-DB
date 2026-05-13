const mongoose=require('mongoose');

const connectDB=()=>{
    mongoose.connect(process.env.DB)
    .then(()=>console.log("Connected to Database"))
    .catch((e)=>{
        console.log("Connecttion to db failed");
        console.log(e.message);
        process.exit(1);
    })
};

module.exports=connectDB;