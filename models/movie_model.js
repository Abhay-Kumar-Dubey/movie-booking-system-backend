const mongoose=require('mongoose');

const movieSchema = mongoose.Schema({
  title:{
    type:String,
    required:true,
  },
  description:{
    type:String,
    required:true,
  },
  casts:{
    type:[String],
    required:true,
  },
  trailerUrl:{
    type:String,
    required:true,
  },
  language:{
    type:String,
    required:true,
    default:"English"
  },
  releaseDate:{
    type:String,
    required:true,
  },
  director:{
    type:String,
    required:true,
  },
  releaseStatus:{
    type:String,
    required:true,
    default:"RELEASED"
  }

},{timestamps:true});

const model = mongoose.model('Movie',movieSchema);
module.exports=model;