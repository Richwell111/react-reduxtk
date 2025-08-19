import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
  loading: boolean; // track async status
}

const initialState: CounterState = {
  value: 0,
  loading: false
};

// Async thunk
export const incrementAsync = createAsyncThunk<number, number>(
  'counter/incrementAsync',
  async (amount: number) => {
    return new Promise<number>((resolve) => {
      setTimeout(() => {
        resolve(amount);
      }, 1000);
    });
  }
);

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
  extraReducers: (builder) => {
    // Pending: operation started
    builder.addCase(incrementAsync.pending, (state) => {
      state.loading = true;
    });
    // Fulfilled: operation succeeded
    builder.addCase(incrementAsync.fulfilled, (state, action) => {
      state.value += action.payload;
      state.loading = false;
    });
    // Rejected: operation failed
    builder.addCase(incrementAsync.rejected, (state) => {
      state.loading = false;
    });
  }
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
