import dns from 'node:dns';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from './models/Users.js';
import 'dotenv/config';
import bcrypt from 'bcrypt';
import MovieModel from './models/Movies.js';
import BookingModel from './models/Bookings.js';
import CinemaModel from './models/Cinemas.js';
import 'dotenv/config';

const app=express();

app.use(cors());
app.use(express.json());

const PORT=process.env.PORT || 3003;
const conStr=process.env.MONGO_URI;

if(process.env.DNS_SERVERS){
    dns.setServers(
        process.env.DNS_SERVERS.split(',').map((s)=>s.trim()).filter(Boolean)
    );
}

mongoose.connect(conStr)
        .then(()=>console.log("Database connected.."))
        .catch(err=>console.log(err));

app.listen(PORT,()=>{
    console.log("Server connected at port no "+PORT)
});

app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await UserModel.findOne({email:email});

        if(user){
            const match=await bcrypt.compare(password,user.password);

            if(match){
                res.send({
                    user:{
                        _id:user._id,
                        email:user.email,
                        uname:user.uname,
                        phone:user.phone
                    },
                    message:"success"
                });
            }
            else
                res.send({message:"Invalid Credentials"})
        }
        else
            res.send({message:"User not found"});
    }
    catch(error){
        console.log(error.message);
        res.status(500).send({message:"Server Error"});
    }
});

app.post("/register",async(req,res)=>{
    try{
        const {email,uname,phone,password}=req.body;
        const user=await UserModel.findOne({email:email});

        if(user){
            res.send({message:"User already exists.."})
        }
        else{
            const hpass=await bcrypt.hash(password,10);
            const newuser=new UserModel({email,password:hpass,uname,phone});

            await newuser.save();

            res.send({message:"User Registered"});
        }
    }
    catch(error){
        res.send(error);
    }
});

app.put("/changePassword",async(req,res)=>{
    try{
        const {email,currentPassword,newPassword,confirmPassword}=req.body;

        if(typeof email!=="string" ||
           typeof currentPassword!=="string" ||
           typeof newPassword!=="string" ||
           typeof confirmPassword!=="string"){
            return res.status(400).send({message:"Invalid data"});
        }

        if(!email || !currentPassword || !newPassword || !confirmPassword){
            return res.status(400).send({message:"All fields are required"});
        }

        if(newPassword.length<8){
            return res.status(400).send({message:"Password must be at least 8 characters"});
        }

        if(Buffer.byteLength(newPassword,"utf8")>72){
            return res.status(400).send({message:"Password is too long"});
        }

        if(newPassword!==confirmPassword){
            return res.status(400).send({message:"Passwords must match"});
        }

        const user=await UserModel.findOne({email:email});

        if(!user){
            return res.status(401).send({message:"Invalid Credentials"});
        }

        const match=await bcrypt.compare(currentPassword,user.password);

        if(!match){
            return res.status(401).send({message:"Invalid Credentials"});
        }

        user.password=await bcrypt.hash(newPassword,10);

        await user.save();

        res.send({message:"Password Updated"});
    }
    catch(error){
        res.status(500).send({message:"Unable to update password"});
    }
});

app.get("/movies",async(req,res)=>{
    try{
        const movies=await MovieModel.find();
        res.send(movies);
    }
    catch(error){
        res.send(error);
    }
});

app.post("/addMovie",async(req,res)=>{
    try{
        const {poster,title,genre,rating,description,timing,startDate,endDate}=req.body;
       
        // Validate movie screening dates
if(!startDate || !endDate || endDate<startDate){
    return res.status(400).send({message:"Invalid dates"});
}

        const newMovie=new MovieModel({
            poster,title,genre,rating,description,timing,startDate,endDate
        });

        await newMovie.save();

        res.send(newMovie);
    }
    catch(error){
        res.send(error);
    }
});

app.get("/users",async(req,res)=>{
    try{
        const users=await UserModel.find().select("-password");

        res.send(users);
    }
    catch(error){
        res.send(error);
    }
});

app.delete("/deleteMovie/:mCode",async(req,res)=>{
    try{
        const movie=await MovieModel.findOneAndDelete({_id:req.params.mCode});

        res.send({movie:movie,message:"Movie Deleted"});
    }
    catch(error){
        res.send(error);
    }
});

app.put("/updateMovie",async(req,res)=>{
    try{
        const {_id,poster,title,genre,rating,description,timing,startDate,endDate}=req.body;

        const movie=await MovieModel.findOne({_id:_id});

        if(!movie){
            return res.status(404).send({message:"Movie not found"});
        }

        if(!startDate || !endDate || endDate<startDate){
            return res.status(400).send({message:"Invalid dates"});
        }

        movie.poster=poster;
        movie.title=title;
        movie.genre=genre;
        movie.rating=rating;
        movie.description=description;
        movie.timing=timing;
        movie.startDate=startDate;
        movie.endDate=endDate;

        await movie.save();

        res.send({movie:movie,message:"Movie Updated"});
    }
    catch(error){
        res.status(400).send({message:"Unable to update movie"});
    }
});

const refreshmentList=[
    {name:"Popcorn",price:2},
    {name:"Nachos",price:2.5},
    {name:"Soft Drink",price:1.5},
    {name:"Hot Dog",price:2},
    {name:"Chocolate Bar",price:1},
    {name:"Water",price:0.5}
];

app.get("/refreshments",async(req,res)=>{
    res.send(refreshmentList);
});
app.post("/addBooking",async(req,res)=>{
    try{
        const {email,movieId,timing,bookingDate,tickets,ticketType="Standard",refreshments=[]}=req.body;

        const movie=await MovieModel.findOne({_id:movieId});

        if(!movie){
            return res.status(400).send({message:"Movie not found"});
        }
// Validate booking date and screening time
        const date=new Date(bookingDate);

if(!bookingDate || isNaN(date.getTime()) ||
   date<new Date(movie.startDate) ||
   date>new Date(movie.endDate)){
    return res.status(400).send({message:"Invalid booking date"});
}

if(!timing || !movie.timing.split(",").map((t)=>t.trim()).includes(timing)){
    return res.status(400).send({message:"Invalid screening time"});
}


        if(!Number.isInteger(Number(tickets)) || tickets<1){
            return res.status(400).send({message:"Invalid number of tickets"});
        }

        if(ticketType!=="Standard" && ticketType!=="Pro"){
            return res.status(400).send({message:"Invalid ticket type"});
        }

        let ticketPrice=3;

        if(ticketType==="Pro"){
            ticketPrice=4.5;
        }

        let refreshmentsTotal=0;
        let selectedRefreshments=[];

        if(!Array.isArray(refreshments)){
            return res.status(400).send({message:"Invalid refreshments"});
        }

        for(let i=0;i<refreshments.length;i++){

            const r=refreshments[i];

            if(!r){
                return res.status(400).send({message:"Invalid item"});
            }

            const item=refreshmentList.find(
                (f)=>f.name===r.name
            );

            if(!item){
                return res.status(400).send({message:"Refreshment not found"});
            }

            if(!Number.isInteger(Number(r.quantity)) || r.quantity<1){
                return res.status(400).send({message:"Invalid quantity"});
            }

            let price=item.price;
            let size="Regular";
            let flavour="";

            if(item.name==="Popcorn"){

                size=r.size;
                flavour=r.flavour;

                if(size==="Small"){
                    price=2;
                }
                else if(size==="Medium"){
                    price=2.5;
                }
                else if(size==="Large"){
                    price=3;
                }
                else{
                    return res.status(400).send({message:"Invalid size"});
                }

                if(flavour!=="Plain" && flavour!=="Butter" &&
                   flavour!=="Caramel" && flavour!=="Cheese"){
                    return res.status(400).send({message:"Invalid flavour"});
                }
            }

            refreshmentsTotal=refreshmentsTotal+(price*r.quantity);

            selectedRefreshments.push({
                name:item.name,
                size:size,
                flavour:flavour,
                quantity:Number(r.quantity),
                price:price
            });
        }

        const totalPrice=(tickets*ticketPrice)+refreshmentsTotal;

        const newBooking=new BookingModel({
            email,
            movieId,
            movieTitle:movie.title,
            timing,
            bookingDate,
            ticketType,
            tickets,
            refreshments:selectedRefreshments,
            refreshmentsTotal,
            totalPrice
        });

        await newBooking.save();

        res.send({booking:newBooking,message:"Booking Successful"});
    }
    catch(error){
        res.status(400).send({message:"Unable to book tickets"});
    }
});


app.get("/getBookings/:email",async(req,res)=>{
    try{
        const bookings=await BookingModel.find({email:req.params.email});

        res.send(bookings);
    }
    catch(error){
        res.status(400).send({message:"Unable to load bookings"});
    }
});
app.put("/updateBooking",async(req,res)=>{
    try{
        const {_id,tickets}=req.body;

        const booking=await BookingModel.findOne({_id:_id});

        if(!booking){
            return res.status(404).send({message:"Booking not found"});
        }

        if(!Number.isInteger(Number(tickets)) || tickets<1){
            return res.status(400).send({message:"Invalid number of tickets"});
        }

        let ticketPrice=3;

        if(booking.ticketType==="Pro"){
            ticketPrice=4.5;
        }

        booking.tickets=tickets;
        booking.totalPrice=(tickets*ticketPrice)+(booking.refreshmentsTotal||0);

        await booking.save();

        res.send({booking:booking,message:"Booking Updated"});
    }
    catch(error){
        res.status(400).send({message:"Unable to update booking"});
    }
});

app.delete("/deleteBooking/:bid",async(req,res)=>{
    try{
        const booking=await BookingModel.findOneAndDelete({_id:req.params.bid});

        if(!booking){
            return res.status(404).send({message:"Booking not found"});
        }

        res.send({booking:booking,message:"Booking Deleted"});
    }
    catch(error){
        res.status(400).send({message:"Unable to delete booking"});
    }
});

app.post("/addCinema",async(req,res)=>{
    try{
        const {name,city,lat,lng,isActive}=req.body;

        const cinema=new CinemaModel({
            name,city,lat,lng,isActive
        });

        await cinema.save();

        res.send({cinema:cinema,message:"Cinema Added"});
    }
    catch(error){
        res.status(400).send({message:"Unable to add cinema"});
    }
});

app.get("/cinemas",async(req,res)=>{
    try{
        const cinemas=await CinemaModel.find();

        res.send(cinemas);
    }
    catch(error){
        res.status(400).send({message:"Unable to load cinemas"});
    }
});

app.put("/updateCinema",async(req,res)=>{
    try{
        const {_id,name,city,lat,lng,isActive}=req.body;

        const cinema=await CinemaModel.findOne({_id:_id});

        if(!cinema){
            return res.status(404).send({message:"Cinema not found"});
        }

        cinema.name=name;
        cinema.city=city;
        cinema.lat=lat;
        cinema.lng=lng;
        cinema.isActive=isActive;

        await cinema.save();

        res.send({cinema:cinema,message:"Cinema Updated"});
    }
    catch(error){
        res.status(400).send({message:"Unable to update cinema"});
    }
});

app.delete("/deleteCinema/:cid",async(req,res)=>{
    try{
        const cinema=await CinemaModel.findOneAndDelete({_id:req.params.cid});

        if(!cinema){
            return res.status(404).send({message:"Cinema not found"});
        }

        res.send({cinema:cinema,message:"Cinema Deleted"});
    }
    catch(error){
        res.status(400).send({message:"Unable to delete cinema"});
    }
});

app.put("/updateProfile",async(req,res)=>{
    try{
        const {_id,uname,phone}=req.body;

        const user=await UserModel.findOne({_id:_id});

        if(!user){
            return res.status(404).send({message:"User not found"});
        }

        if(!uname || uname.trim().length<3){
            return res.status(400).send({message:"Invalid name"});
        }

        if(!/^[79]\d{7}$/.test(phone)){
            return res.status(400).send({message:"Invalid phone number"});
        }

        user.uname=uname;
        user.phone=phone;

        await user.save();

        res.send({
            user:{
                _id:user._id,
                email:user.email,
                uname:user.uname,
                phone:user.phone
            },
            message:"Profile Updated"
        });
    }
    catch(error){
        res.status(400).send({message:"Unable to update profile"});
    }
});