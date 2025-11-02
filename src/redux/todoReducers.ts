import { createSlice,type PayloadAction } from '@reduxjs/toolkit';
import type { Todo } from '../Types/todoTypes';


interface TodosState {
    todos: Todo[];
}


const initialState: TodosState = {
    todos: [],
};


const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
            const newTodo: Todo = {
                id:  Math.floor(Math.random() * 1000000),
                text: action.payload,
                dueDate: Date.now(),
                completed: false,
            };
            state.todos.push(newTodo);
        },
        toggleTodo: (state, action: PayloadAction<number>) => {
            const todo = state.todos.find((t) => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },
        deleteTodo: (state, action: PayloadAction<number>) => {
            state.todos.filter((t) => t.id !== action.payload);
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;