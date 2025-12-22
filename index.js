require("dotenv").config()
const express = require("express")
const app = express()
const port = process.env.PORT || 3000

app.get("/",(req,res)=>{
    res.send("<h1>Hello World</h1>");
})

app.get("/profile",(req,res)=>{
    res.send("Welcome to my profile");
})

app.listen(port,()=>{
    console.log(`Server running at ${port}`);
    
})