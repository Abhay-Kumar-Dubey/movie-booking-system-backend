const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userModel = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true
  },
  phoneNumber:{
    type:String,
    required:true,
    unique:true,
    trim:true
  },
  email:{
    type:String,
    required:true,
    unique:true,
    trim:true,
    lowercase:true,
    match: [
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    "Please enter a valid email address"
  ]
  },
  password:{
    type:String,
    required:true,
    minlength:6
  }
},{timestamps:true});

userModel.pre('save', async function(){
  if(!this.isModified('password')){
  }else{
     const hash =await bcrypt.hash(this.password,10);
     this.password=hash;
  }
 
})

module.exports=mongoose.model("User",userModel);