const movieModel = require('../models/movie_model');
const movieServices = require('../services/movie-services');

const addMovieController= async(req,res)=>{
  try {
    const response = await movieServices.createMovie(req.body);
    if(response.error){
      return res.status(response.code).json({
        success:false,
        error:response.error,
        message:"Validation failed on few parameters of req body"
      })
    }
   return res.status(200).json({
    success:true,
    message:"Movie added to database successfully",
    data:response
  })
  } catch (error) {
    console.log('Could not add movie to database ,something went wrong');
    console.log(error);
  }
  
};

module.exports=addMovieController;