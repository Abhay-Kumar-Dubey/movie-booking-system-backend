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
  duration:{
    type:String,
    required:true,
  },
  genre:{
    type:[String],
    required:true,
  },
  languages:{
    type:[String],
    required:true,
  },
  format:{
    type:String,
    required:true,
    default:["2D"]
  },
  releaseDate:{
    type:String,
    required:true,
  },
  votes:{
    type:Number,
    required:true,
  },
  rating:{
    type:String,
    required:true,
    
  },
  posterUrl:{
    type:String,
    required:true,
  },
  certifications:{
    type:String,
    required:true
  }

},{timestamps:true});

const model = mongoose.model('Movie',movieSchema);
module.exports=model;