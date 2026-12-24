import { configureStore } from "@reduxjs/toolkit";

import transactionReducer from "../features/transactions/transactionSlice";

import {
  selectTransactions,
} from "../features/transactions/transactionSelectors";

import {
  loadTransactions,
  saveTransactions,
} from "../utils/storage";

const savedTransactions = loadTransactions();

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
  },

  preloadedState:
    savedTransactions !== null
      ? {
          transactions: {
            transactions: savedTransactions,
          },
        }
      : undefined,
});

let previousTransactions = selectTransactions(
  store.getState()
);

store.subscribe(() => {
  const currentTransactions = selectTransactions(
    store.getState()
  );

  if (currentTransactions !== previousTransactions) {
    saveTransactions(currentTransactions);

    previousTransactions = currentTransactions;
  }
});