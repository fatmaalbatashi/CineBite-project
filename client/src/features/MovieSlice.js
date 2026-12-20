
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Get Movies
export const getMovies = createAsyncThunk("movie/getMovies", async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get("http://localhost:3003/movies");
        return response.data;
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error fetching movies");
    }
});

// Add Movie
export const insertMovie = createAsyncThunk("movie/insertMovie", async (mdata, { rejectWithValue }) => {
    try {
        const response = await axios.post("http://localhost:3003/addMovie", mdata);
        return response.data;
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error adding movie");
    }
});

export const deleteMovie=createAsyncThunk("movie/deleteMovie",async(mCode,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`http://localhost:3003/deleteMovie/${mCode}`);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to delete the movie");
    }
});

export const updateMovie=createAsyncThunk("movie/updateMovie",async(mdata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/updateMovie",mdata);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update movie");
    }
});

const initialState = {
    movies: [],
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
};

export const MovieSlice = createSlice({
    name: "movie",
    initialState,

    reducers: {
        resetMovieStatus: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
        }
    },

    extraReducers: (builder) => {

        // Get Movies
        builder.addCase(getMovies.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        })

        .addCase(getMovies.fulfilled, (state, action) => {
            state.isLoading = false;
            state.movies = action.payload;
        })

        .addCase(getMovies.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
        })

        // Add Movie
        .addCase(insertMovie.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        })

        .addCase(insertMovie.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.message = "Movie added successfully";

            if (action.payload && action.payload._id) {
                state.movies.push(action.payload);
            }
        })

        .addCase(insertMovie.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
        })

       .addCase(deleteMovie.pending,(state)=>{
    state.isLoading=true;
    state.isError=false;
})
.addCase(deleteMovie.fulfilled,(state,action)=>{
    state.isLoading=false;
    state.movies=state.movies.filter(movie=>movie._id!==action.payload.movie._id);
    state.isSuccess=true;
    state.message=action.payload.message;
})
.addCase(deleteMovie.rejected,(state,action)=>{
    state.isLoading=false;
    state.isError=true;
    state.message=action.payload;
})
.addCase(updateMovie.pending,(state)=>{
    state.isLoading=true;
    state.isError=false;
})
.addCase(updateMovie.fulfilled,(state,action)=>{
    state.isLoading=false;
    state.isSuccess=true;
    state.message=action.payload.message;
})
.addCase(updateMovie.rejected,(state,action)=>{
    state.isLoading=false;
    state.isError=true;
    state.message=action.payload;
})
    }
});

export const { resetMovieStatus } = MovieSlice.actions;
export default MovieSlice.reducer;
