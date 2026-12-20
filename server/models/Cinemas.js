import mongoose from 'mongoose';

const CinemaSchema=mongoose.Schema({
    name:{type:String,required:true},
    city:{type:String,required:true},
    lat:{type:Number,required:true,min:-90,max:90},
    lng:{type:Number,required:true,min:-180,max:180},
    isActive:{type:Boolean,default:true},
    createdAt:{type:Date,default:Date.now}
});

const CinemaModel=mongoose.model("Cinemas",CinemaSchema,"Cinemas");

export default CinemaModel;
