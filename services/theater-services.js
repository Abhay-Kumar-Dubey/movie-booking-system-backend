const theaterModel =require('../models/theater_model');

const addTheater = async(data)=>{
  try {
    const newTheater = await theaterModel.create(data);
    return newTheater;
  } catch (error) {
    if(error.name === 'ValidationError'){
      const errors = Object.values(error.errors).map((err)=>err.message);
      return {error:errors,code:400}
    }else{
      throw error;
    }
    
  }
}

const showAllTheater = async()=>{
  try {
    const Theater = await theaterModel.find();
    return Theater;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

const updateMovieInTheater = async(theaterID,insert,movieIds)=>{
  const theater= await theaterModel.findById(theaterID);
  if(!theater){
    return {
      error:"No such theater found for this ID",
      code:404
    }
  }
  if(insert){
    movieIds.forEach(movieId => {
      theater.movies.push(movieId);
    });
  }else{
    console.log("This is running")
    let savedMovieIds=theater.movies;
    movieIds.forEach(movieId=>{
      savedMovieIds = savedMovieIds.filter(smi=>!movieIds.includes(smi.toString()));
    })
    theater.movies = savedMovieIds;
  }
  await theater.save();
  return theater;
}

module.exports={addTheater,showAllTheater,updateMovieInTheater}