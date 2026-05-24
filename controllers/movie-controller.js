const movieModel = require('../models/movie_model');
const addMovieController= async(req,res)=>{
  try {
    const newAddedMovie = await movieModel.create({
    title:req.body.title,
    description: req.body.description,
    casts:req.body.casts,
    trailerUrl: req.body.trailerUrl,
    language:req.body.language,
    releaseDate: req.body.releaseDate,
    director:req.body.director,
    releaseStatus: req.body.releaseStatus,

  })
  res.status(200).json({
    success:true,
    message:"Movie added to database successfully",
    data:newAddedMovie
  })
  } catch (error) {
    console.log('Could not add movie to database ,something went wrong');
    console.log(error);
  }
  
};

module.exports=addMovieController;