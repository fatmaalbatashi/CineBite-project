import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

export const getCinemas=createAsyncThunk("cinema/getCinemas",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get("http://localhost:3003/cinemas");
        return response.data;
    }
    catch(error){
        return rejectWithValue("Unable to load cinemas");
    }
});

export const addCinema=createAsyncThunk("cinema/addCinema",async(cdata,{rejectWithValue})=>{
    try{
        const response=await axios.post("http://localhost:3003/addCinema",cdata);
        return response.data;
    }
    catch(error){
        return rejectWithValue("Unable to add cinema");
    }
});

export const updateCinema=createAsyncThunk("cinema/updateCinema",async(cdata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/updateCinema",cdata);
        return response.data;
    }
    catch(error){
        return rejectWithValue("Unable to update cinema");
    }
});

export const deleteCinema=createAsyncThunk("cinema/deleteCinema",async(cid,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`http://localhost:3003/deleteCinema/${cid}`);
        return response.data;
    }
    catch(error){
        return rejectWithValue("Unable to delete cinema");
    }
});

const initialState={
    cinemas:[],
    isLoading:false,
    isSuccess:false,
    isError:false,
    message:""
};

export const CinemaSlice=createSlice({
    name:"cinema",
    initialState,
    reducers:{},

    extraReducers:(builder)=>{
        builder.addCase(getCinemas.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(getCinemas.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.cinemas=action.payload;
        })
        .addCase(getCinemas.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(addCinema.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(addCinema.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;
            state.cinemas.push(action.payload.cinema);
        })
        .addCase(addCinema.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(updateCinema.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(updateCinema.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;

            const cinema=state.cinemas.find(
                (c)=>c._id===action.payload.cinema._id
            );

            if(cinema){
                cinema.name=action.payload.cinema.name;
                cinema.city=action.payload.cinema.city;
                cinema.lat=action.payload.cinema.lat;
                cinema.lng=action.payload.cinema.lng;
                cinema.isActive=action.payload.cinema.isActive;
            }
        })
        .addCase(updateCinema.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(deleteCinema.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(deleteCinema.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSuccess=true;
            state.message=action.payload.message;

            state.cinemas=state.cinemas.filter(
                (c)=>c._id!==action.payload.cinema._id
            );
        })
        .addCase(deleteCinema.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});

export default CinemaSlice.reducer;