const mongoose = require('mongoose');
require('dotenv').config();
const dns = require('dns');
dns.setServers(["1.1.1.1","8.8.8.8"])
const connectDb = mongoose.connect("mongodb+srv://admin:admin@cluster0.q4d0w6p.mongodb.net/?appName=Cluster0").then(()=>{
  console.log("Server is connected to MongoDB");
}).catch((error)=>{
  console.log("Some Error occured while connecting to DB");
  console.log(error);
});

module.exports=connectDb;