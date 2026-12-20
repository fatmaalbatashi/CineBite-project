import mongoose from 'mongoose';

const UserSchema=mongoose.Schema({
    phone:{type:String,required:true,unique:true},
    email:{type:String,required:true,unique:true,lowercase:true,trim:true},
    uname:{type:String,required:true},
    password:{type:String,required:true},

});

const UserModel=mongoose.model("Users",UserSchema,"Users");
export default UserModel;