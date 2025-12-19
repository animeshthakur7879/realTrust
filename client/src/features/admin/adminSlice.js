// const { createSlice } = require("@reduxjs/toolkit");
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import adminService from "./adminService";

const adminSlice = createSlice(
    {
        name: "admin",
        initialState: {
            rprojects: [],
            rclients: [],
            responses: [],
            subscribers: [], 
            isLoading: false,
            isSuccess: false,
            isError: false,
            message: ""
        },
        reducers: {} ,
        extraReducers: (builder) => {
            builder
            .addCase(getProjects.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(getProjects.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rprojects = action.payload;
            })
            .addCase(getProjects.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })  
            .addCase(addProject.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(addProject.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rprojects.push(action.payload);
            })
            .addCase(addProject.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })   
            .addCase(deleteProject.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(deleteProject.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rprojects = state.rprojects.filter(
                    (project) => project._id !== action.payload._id
                );
            })
            .addCase(deleteProject.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            //clients
            .addCase(addClient.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(addClient.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rclients.push(action.payload);
            })
            .addCase(addClient.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(getClients.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(getClients.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rclients = action.payload;
            })
            .addCase(getClients.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(deleteClient.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(deleteClient.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.rclients = state.rclients.filter(
                    (client) => client._id !== action.payload._id
                );
            })
            .addCase(deleteClient.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            //responses
            .addCase(getResponses.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(getResponses.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.responses = action.payload;
            })
            .addCase(getResponses.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            //subcribers
            .addCase(getSubscribers.pending, (state) => {
                state.isLoading = true;
            })  
            .addCase(getSubscribers.fulfilled, (state , action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.subscribers = action.payload;
            })
            .addCase(getSubscribers.rejected, (state , action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
        }
    }
)

export default adminSlice.reducer

//Projects 
export const getProjects = createAsyncThunk(
    'admin/getProjects',
    async(_ , thunkAPI) => {
        try {
            return await adminService.getProjects();
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)

export const addProject = createAsyncThunk(
    'admin/addProject',
    async(formData , thunkAPI) => {
        try {
            return await adminService.addProject(formData);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)

export const deleteProject = createAsyncThunk(
    'admin/deleteProject',
    async(pid , thunkAPI) => {
        try {
            return await adminService.deleteProject(pid);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }           
    }
)


export const addClient = createAsyncThunk(
    'admin/addClient',
    async(formData , thunkAPI) => {
        try {
            return await adminService.addClient(formData);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }   
)

export const getClients = createAsyncThunk(
    'admin/getClients',
    async(_ , thunkAPI) => {
        try {
            return await adminService.getClients();
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }   
    }
)

export const deleteClient = createAsyncThunk(
    'admin/deleteClient',
    async(cid , thunkAPI) => {
        try {
            return await adminService.deleteClient(cid);
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }       
    }
)

export const getResponses = createAsyncThunk(
    'admin/getResponses',
    async(_ , thunkAPI) => {
        try {
            return await adminService.getResponses();
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)

export const getSubscribers = createAsyncThunk(
    'admin/getSubscribers',
    async(_ , thunkAPI) => {
        try {
            return await adminService.getSubscribers();
        } catch (error) {
            const message = error.responses.data.message
            return thunkAPI.rejectWithValue(message);
        }
    }
)