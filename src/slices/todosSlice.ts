import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTodos = createAsyncThunk('fetchTodos', async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5")
        return response.data;
    } catch (error) {
        throw error;
    }
})

const todosSlice = createSlice({
    name: 'todos',
    initialState: {
        isLoading: false,
        data: [],
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchTodos.pending, (state, action) => {
            state.isLoading = true;
            state.error = null;
        }),
        builder.addCase(fetchTodos.fulfilled, (state, action) => {
                state.data = action.payload;
                state.isLoading = false;
        }),
        builder.addCase(fetchTodos.rejected, (state, action) => {
                state.isLoading = false;
                 state.error = null;
        })
    }
})

export default todosSlice.reducer;