const mongoose = require('mongoose');

const theaterModel = mongoose.Schema({
  name:{
    type:String,
    required:true,

  },
  address:{
    type:String,
    required:true
  },
  city:{
    type:String,
    required:true
  },
  pincode:{
    type:Number,
    required:true
  },
  movies:{
    type:[mongoose.Schema.Types.ObjectId],
    ref:"Movie"
  }
});

module.exports= mongoose.model('Theaters',theaterModel);