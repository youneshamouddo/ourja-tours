import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../axiosConfig';

// Fetch the user data
export const fetchUser = createAsyncThunk('user/fetchUser', async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get('/user');
    return response.data; 
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch user');
  }
});

// Fetch the client user data
export const fetchClientUser = createAsyncThunk('user/fetchClientUser', async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get('clients/auth');
    return response.data; 
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch client user');
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,        
    loading: false,     
    error: null,       
  },
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle fetchUser actions
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null;
      })

      // Handle fetchClientUser actions
      .addCase(fetchClientUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClientUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchClientUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null;
      });
  },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;
