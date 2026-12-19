import {configureStore} from "@reduxjs/toolkit";
import UserSlice from "./features/UserSlice";
import MovieSlice from "./features/MovieSlice";
import BookingSlice from "./features/BookingSlice";
import CinemaSlice from "./features/CinemaSlice";

export const store=configureStore({
    reducer:{
        user:UserSlice,
        movie:MovieSlice,
        booking:BookingSlice,
        cinema:CinemaSlice
    }
});