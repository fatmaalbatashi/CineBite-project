import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

export const login=createAsyncThunk("user/login",async(udata,{rejectWithValue})=>{
    try{
        const response=await axios.post("http://localhost:3003/login",udata);
        if(response.data.user)
            return response.data;
        else
            return rejectWithValue(response?.data?.message||"Invalid Credentials");
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Invalid Credentials");
    }
});

export const register=createAsyncThunk("user/register",async(udata,{rejectWithValue})=>{
    try{
        const response=await axios.post("http://localhost:3003/register",udata);
        if(response.data)
            return response.data;
        else
            return rejectWithValue(response?.data?.message||"Error in Registration");
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Error in Registration");
    }
});

export const getUsers=createAsyncThunk("user/getUsers",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get("http://localhost:3003/users");
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Error fetching users");
    }
});

export const updateProfile=createAsyncThunk("user/updateProfile",async(udata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/updateProfile",udata);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update profile");
    }
});

export const changePassword=createAsyncThunk("user/changePassword",async(udata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/changePassword",udata);
        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update password");
    }
});

const initialState={
    user:{},
    users:[],
    isLoading:false,
    isSucess:false,
    isError:false,
    message:""
};

export const UserSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        resetStatus:(state)=>{
            state.user={};
            state.users=[];
            state.isLoading=false;
            state.isSucess=false;
            state.isError=false;
            state.message="";
        },

        resetUserMessage:(state)=>{
            state.isLoading=false;
            state.isSucess=false;
            state.isError=false;
            state.message="";
        }
    },

    extraReducers:(builder)=>{
        builder.addCase(login.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.user=action.payload.user;
            state.message=action.payload.message;
            state.isSucess=true;
        })
        .addCase(login.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(register.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(register.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.message=action.payload.message;
            state.isSucess=true;
        })
        .addCase(register.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(getUsers.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(getUsers.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.users=action.payload;
        })
        .addCase(getUsers.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(updateProfile.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
        })
        .addCase(updateProfile.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSucess=true;
            state.user=action.payload.user;
            state.message=action.payload.message;
        })
        .addCase(updateProfile.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })

        .addCase(changePassword.pending,(state)=>{
            state.isLoading=true;
            state.isError=false;
            state.isSucess=false;
            state.message="";
        })
        .addCase(changePassword.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.isSucess=true;
            state.message=action.payload.message;
        })
        .addCase(changePassword.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        });
    }
});

export const {resetStatus,resetUserMessage}=UserSlice.actions;
export default UserSlice.reducer;