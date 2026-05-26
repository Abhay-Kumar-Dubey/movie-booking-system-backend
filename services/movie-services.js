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

module.exports = {createMovie};