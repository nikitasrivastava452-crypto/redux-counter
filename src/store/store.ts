import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../slices/counterSlice';
import todosReducer from '../slices/todosSlice';

const store  = configureStore({
    reducer: {
        counter: counterReducer,
        todos: todosReducer
    },
    devTools: true
})

export default store;
