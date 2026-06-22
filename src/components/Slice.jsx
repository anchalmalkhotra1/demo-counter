import {createSlice} from "@reduxjs/toolkit";
const initialState = {value:0};

const countSlice = createSlice({
      name: "Count",
      initialState,
      reducers: {
        increment:(state) => {
            state.value += 1;
        },
        decrement:(state) => {
            state.value -= 1;
        },
        incrementByAmount:(state, action) => {
            state.value += action.payload;
        },
        decrementByAmount:(state, action) => {
           state.value -= action.payload;
        },
      },
});

export const {increment, decrement, incrementByAmount, decrementByAmount} = countSlice.actions;
export default countSlice.reducer;