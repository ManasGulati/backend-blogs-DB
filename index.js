const express=require('express');
const app=express();
require('dotenv').config();
const connectDB=require("./config/database");
const {router}=require('./routes/blog')

const {PORT}=process.env;
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, ngrok-skip-browser-warning');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(router);



app.listen(PORT,()=>{
    
});

connectDB();