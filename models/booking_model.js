const mongoose = require("mongoose")
const {BOOKING_STATUS}=require("../Utils/constants")

const bookingSchema = mongoose.Schema({
  movieId:{
    type: mongoose.Schema.Types.ObjectId,
    required:true,
    ref:'Movie'
  },
  theaterId:{
    type: mongoose.Schema.Types.ObjectId,
    required:true,
    ref:'Theaters'
  },
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,
    ref:'User'
  },
  timing:{
    type:String,
    required:true,
  },
  noOfSeats:{
    type:Number,
    required:true,
  },
  totalCost:{
    type:Number,
    required:true,
  },
  status:{
    type:String,
    required:true,
    enum:{
      values:[BOOKING_STATUS.processing,BOOKING_STATUS.cancelled,BOOKING_STATUS.successful],
      message:"Invalid Booking Status"
    },
    default:BOOKING_STATUS.processing,
  }
},{timestamps:true});

const Booking = mongoose.model('Booking',bookingSchema);
module.exports=Booking;