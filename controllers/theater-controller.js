const theaterServices = require('../services/theater-services')

const addTheaterController = async(req,res)=>{
  try {
    const response= await theaterServices.addTheater(req.body);
    if(response.error){
      return res.status(400).json({
        success:false,
        error: response.error,
        message:"Something went wrong. You send some wrong input ig"
      })
      
    }
    return res.status(200).json({
        success:true,
        data:response,
        message:"Theater added to DB successfully!"
      })
  } catch (error) {
    console.log('Could not add theater to database ,something went wrong');
    console.log(error);
  }
  
}

const showAllTheaterController = async(req,res)=>{
  try {
    const response = await theaterServices.showAllTheater(req.query);
    
    return res.status(200).json({
      success:true,
      data:response,
      message:"All theater fetched successfully!"
    })
  } catch (error) {
    
      return res.status(404).json({
        success:false,
        error:error.message,
        message:"Oops something went wrong , try again!"
      });

    console.log(error);
    throw error;
  }
}

const addMovieToTheater = async (req,res)=>{
  try {
    const response = await theaterServices.updateMovieInTheater(req.params.id,req.body.insert,req.body.movieIds);
    if(response.error){
      return res.status(400).json({
        success:false,error:response.error,message:"Movie couldn't be added to DB"
      })
    }
    return res.status(200).json({
      success:true,
      data:response,
      message:"Movies updated in the DB"
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({success:false,error:error,message:"Movie couldn't be added to DB"});
  }
}

module.exports={addTheaterController,showAllTheaterController,addMovieToTheater}