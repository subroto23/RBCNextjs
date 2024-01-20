import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  count: 0,
};
const counterSlice = createSlice({
  name: "Counter",
  initialState,
  reducers: {
    increment: (state, action) => {
      state.count += action.payload;
    },
  },
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;
