import mongoose from 'mongoose';

const BookingSchema=mongoose.Schema({
    email:{type:String,required:true},
    movieId:{type:String,required:true},
    movieTitle:{type:String,required:true},
    timing:{type:String,required:true},
    bookingDate:{type:Date,required:true},
    ticketType:{type:String,enum:["Standard","Pro"],default:"Standard"},
    tickets:{type:Number,required:true,min:1},
    
    refreshments:[
        {
            name:{type:String,required:true},
            size:{type:String},
            flavour:{type:String},
            quantity:{type:Number,required:true,min:1},
            price:{type:Number,required:true}
        }
    ],
    refreshmentsTotal:{type:Number,default:0},
    totalPrice:{type:Number,required:true},
    isConfirmed:{type:Boolean,default:true}
});

const BookingModel=mongoose.model("Bookings",BookingSchema,"Bookings");

export default BookingModel;