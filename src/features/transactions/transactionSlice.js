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
    },
    updateTransaction: (state, action) => {
      const index = state.transactions.findIndex(
        (transaction) => transaction.id === action.payload.id
      );
      if(index !== -1) {
        state.transactions[index] = {
          ...state.transactions[index],
          ...action.payload,
        };
      }
    },
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload
      );
    },
  }
});

export const { 
  addTransaction,
  updateTransaction,
  deleteTransaction
} = transactionSlice.actions;

export default transactionSlice.reducer;
