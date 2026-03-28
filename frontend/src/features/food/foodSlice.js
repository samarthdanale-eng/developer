import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

const initialState = {
    foodItems: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

// Fetch all food items
export const fetchFoodItems = createAsyncThunk(
    'food/fetchAll',
    async (keyword = '', thunkAPI) => {
        try {
            const response = await api.get(`/food?keyword=${keyword}`);
            return response.data;
        } catch (error) {
            const message =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const foodSlice = createSlice({
    name: 'food',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFoodItems.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchFoodItems.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.foodItems = action.payload;
            })
            .addCase(fetchFoodItems.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export default foodSlice.reducer;
