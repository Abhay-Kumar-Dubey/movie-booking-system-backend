const jwt = require('jsonwebtoken');

const tokenValidation = async(req,res,next)=>{
  try {
    const token = req.header("Authorization");
    if(!token){
      return res.status(401).json({
        success:false,
        message:"Token is missing. Unauthorized Access."
      })
    }
    const decoded = jwt.verify(req.header("Authorization"),process.env.JWT_KEY);
    req.user=decoded;
    next();
  
  } catch (error) {
    return res.status(401).json({
      success:false,
      message:"Token invalid . Unauthorized Access"
    })
  }
  
}

module.exports=tokenValidation;