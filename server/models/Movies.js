
import mongoose from 'mongoose';

const MovieSchema=mongoose.Schema({
    poster:{type:String,required:true},
    title:{type:String,required:true},
    genre: {type: String,required: true},
    rating: {type: Number,required: true,min: 0,max: 10},
    description:{type:String,required:true},
    timing:{type:String,required:true},
    startDate:{type:String,required:true},
    endDate:{type:String,required:true}
});

const MovieModel=mongoose.model("Movies",MovieSchema,"Movies");
export default MovieModel;
