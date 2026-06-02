const userService = require('../services/user-services');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const registerUserController= async(req,res)=>{
  try {
    const response = await userService.userRegister(req.body);
    if(response.error){
      res.status(400).json({
        success:false,
        error:response.error,
        messsage:"Something went wrong , please try again later"
      })
    }
    res.status(200).json({
      success:true,
      data:response,
      message:"User created Successfully !!"
    })
  } catch (error) {
    console.log(error);
    throw(error);
  }
}

const loginUserController=async(req,res)=>{
  try {
    const response = await userService.loginUser(req.body);
    if(response.error){
      res.status(400).json({
        succcess:false,
        error:response.error,
        message:"Incorrect credentials , please check the credentials and try again "
      })
    }else{
      const token = jwt.sign({id:response.id,email:response.email},process.env.JWT_KEY,{expiresIn:'1h'})
      res.status(200).json({
      success:true,
      data:response,
      message:"User logged in successfully !",
      token:token
    })
    } 
    
  } catch (error) {
    console.log(error);
    throw error;
  }
    
}

module.exports={registerUserController,loginUserController}