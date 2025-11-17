import {
    createSlice,
    nanoid
} from '@reduxjs/toolkit'

const initialState = {
    todos: [{
            id: 'abc',
            task: 'Finish Redux setup',
            isDone: false
        },
        {
            id: 'def',
            task: 'Build Todo UI',
            isDone: true
        },
    ],
}

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.todos.unshift(action.payload)
            },
            prepare(task) {
                return {
                    payload: {
                        id: nanoid(),
                        task: task.trim(),
                        isDone: false,
                    },
                }
            },
        },
        toggleTodo(state, action) {
            const todo = state.todos.find((item) => item.id === action.payload)
            if (todo) {
                todo.isDone = !todo.isDone
            }
        },
        deleteTodo(state, action) {
            state.todos = state.todos.filter((item) => item.id !== action.payload)
        },
        clearCompleted(state) {
            state.todos = state.todos.filter((item) => !item.isDone)
        },
    },
})

export const {
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted
} =
todoSlice.actions

export default todoSlice.reducer