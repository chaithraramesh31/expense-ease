import { createSlice } from "@reduxjs/toolkit";
import { transactions } from "../../data/transactions";

const initialState = {
  transactions: transactions,
}

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    }
  }
});

export const { addTransaction } = transactionSlice.actions;

export default transactionSlice.reducer;
