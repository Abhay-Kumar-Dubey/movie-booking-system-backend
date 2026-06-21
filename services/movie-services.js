const movieModel = require('../models/movie_model');

const createMovie = async (data) => {
  try {
    const newMovie = await movieModel.create(data);
    return newMovie;
  } catch (error) {
    if(error.name === 'ValidationError'){
      const errors = Object.values(error.errors).map((err)=>err.message);
      return {error:errors,code:400}
    }else{
      throw error;
    }
    
  }
}
const fetchMovie = async()=>{
  try {
    const movies= await movieModel.find();
    return movies;
  } catch (error) {
    console.log(error);
    throw error;
  }

}

const deleteMovie = async (id) => {
  try {
    const delMovie = await movieModel.findByIdAndDelete(id);
    return delMovie;
  } catch (error) {
    return {error:error,code:400}
    
  }
}

module.exports = {createMovie,deleteMovie,fetchMovie};