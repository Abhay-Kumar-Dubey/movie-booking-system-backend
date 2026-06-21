const userModel = require("../models/user_model")
const bcrypt = require('bcrypt')
const userRegister= async(data)=>{
  try {
    const response = await userModel.create(data);
    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

const loginUser=async(data)=>{
  try {
    const response = await userModel.findOne({email:data.email});
    const isSame =await bcrypt.compare(data.password,response.password)
    if(isSame){
      return {
        success:true,
        data:response,
        message:"User verified "
      }
    }else{
      return {
        success:false,
        error:"Password does not match",
        message:""
      }
    }
  } catch (error) {
    
  }
}
module.exports={userRegister,loginUser,loginUser}