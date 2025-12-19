// const { createSlice } = require("@reduxjs/toolkit");
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import formService from "./formService";

const formSlice = createSlice(
    {
        name : "form",
        initialState : {
            submissions : [],
            isLoading : false,
            isSuccess : false,
            isError : false,
            message : ""
        },
        reducers : {} ,
        extraReducers: (builder) => {
            builder
            .addCase(submitForm.pending, (state) => {
                state.isLoading = true; 
            })  
            .addCase(submitForm.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.submissions.push(action.payload);
            })
            .addCase(submitForm.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(subscribe.pending, (state) => {
                state.isLoading = true; 
            })  
            .addCase(subscribe.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(subscribe.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
        }
    }
)

export default formSlice.reducer;

export const submitForm = createAsyncThunk (
    'form/submitForm' ,
    async (formData , thunkAPI) => {
        console.log(formData)
        try {
            return await formService.submitForm(formData);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)

export const subscribe = createAsyncThunk (
    'form/subscribe' ,
    async (email , thunkAPI) => { 
        try {
            return await formService.subscribe(email);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)