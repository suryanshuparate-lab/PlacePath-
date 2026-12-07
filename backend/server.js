require('dotenv').config();
const express=require('express');const cors=require('cors');
const app=express();app.use(cors());app.use(express.json({limit:'2mb'}));
app.use('/api',require('./routes/api'));app.use((err,req,res,next)=>res.status(err.status||500).json({success:false,message:err.message||'Server error'}));
const port=process.env.PORT||5000;app.listen(port,()=>console.log(`PlacePath API running on http://localhost:${port}`));
