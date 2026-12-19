import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

export const addBooking=createAsyncThunk("booking/addBooking",async(bdata,{rejectWithValue})=>{
    try{
        const response=await axios.post("http://localhost:3003/addBooking",bdata);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to book tickets");
    }
});

export const getBookings=createAsyncThunk("booking/getBookings",async(email,{rejectWithValue})=>{
    try{
        const response=await axios.get(`http://localhost:3003/getBookings/${email}`);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load bookings");
    }
});

export const updateBooking=createAsyncThunk("booking/updateBooking",async(bdata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/updateBooking",bdata);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update booking");
    }
});

export const deleteBooking=createAsyncThunk("booking/deleteBooking",async(bid,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`http://localhost:3003/deleteBooking/${bid}`);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to delete booking");
    }
});

export const getRefreshments=createAsyncThunk("booking/getRefreshments",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get("http://localhost:3003/refreshments");
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load refreshments");
    }
});

const initialState={
    bookings:[],
    refreshments:[],
    isLoading:false,
    isSuccess:false,
    isError:false,
    message:""
};

export const BookingSlice=createSlice({
    name:"booking",
    initialState,
    reducers:{
        resetBookingStatus:(state)=>{
            state.isLoading=false;
            state.isSuccess=false;
            state.isError=false;
            state.message="";
        }
    },

    extraReducers:(builder)=>{
        builder.addCase(addBooking.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(addBooking.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;
            state.bookings.push(action.payload.booking);
        })
        .addCase(addBooking.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(getBookings.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(getBookings.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.bookings=action.payload;
        })
        .addCase(getBookings.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(updateBooking.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(updateBooking.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;

            const booking=state.bookings.find(
                (b)=>b._id===action.payload.booking._id
            );

            if(booking){
                booking.tickets=action.payload.booking.tickets;
                booking.totalPrice=action.payload.booking.totalPrice;
            }
        })
        .addCase(updateBooking.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(deleteBooking.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(deleteBooking.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;

            state.bookings=state.bookings.filter(
                (b)=>b._id!==action.payload.booking._id
            );
        })
        .addCase(deleteBooking.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(getRefreshments.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(getRefreshments.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.refreshments=action.payload;
        })
        .addCase(getRefreshments.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});

export const {resetBookingStatus}=BookingSlice.actions;
export default BookingSlice.reducer;