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

const deleteMovieController= async(req,res)=>{
  try {
    const response = await movieServices.deleteMovie(req.params.id);
    if(response.error){
      return res.status(response.code).json({
        success:false,
        error:response.error,
        message:"Could not delete the iteam with given id"
      })
    }
   return res.status(200).json({
    success:true,
    message:"Item deleted successfully from DB",
    data:response
  })
  } catch (error) {
    console.log('Could not delete movie from database ,something went wrong');
    console.log(error);
  }
  
};

const listMovieController= async(req,res)=>{
  try {
    const movie = await movieServices.fetchMovie();
    console.log(await movieServices.fetchMovie());
    if(!movie || movie.length===0){
      return res.status(400).json({
        success:false,
        message:"No movie fetched . Something went wrong"
      })
    }
    return res.status(200).json({
      success:true,
      data:movie,
      message:"Movie fetched successfully"
    })
  } catch (error) {
    return res.status(500).json({
      success:false,
      error:error.message,
      message:"Something went wrong"
    })
  }
}

module.exports={addMovieController,deleteMovieController,listMovieController};