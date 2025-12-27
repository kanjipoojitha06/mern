const express =require ("express");

const mongoose=require("mongoose");

const User=require("./src/models/user")

const app=express();

app.use(express.json())

app.get("/", (req,res)=>{ 
    res.send ("Created Successfully");
});

app.post("/user", async(req, res)=>{ 
    const data=req.body;
    console.log(data);
    const user=await User.create(data); 
    res.json(user);

})

app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/")
    .then(console.log("MongoDB Connected"))
    .catch(err=>console.log(err));
    console.log("Server Started at 5000"); 
});