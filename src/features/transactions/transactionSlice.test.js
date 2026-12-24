import { describe, it, expect } from "vitest";

import transactionReducer, {
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "./transactionSlice";

const sampleTransaction = {
  id: "txn-001",
  title: "Lunch",
  amount: 350,
  type: "expense",
  category: "Food",
  date: "2026-12-23",
};

describe("Transaction reducers", () => {

  it("should add a new transaction", () => {
    const initialState = {
      transactions: [],
    };

    const result = transactionReducer(
      initialState,
      addTransaction(sampleTransaction)
    );

    expect(result.transactions).toHaveLength(1);

    expect(result.transactions[0]).toEqual(
      sampleTransaction
    );
  });

  it("should update an existing transaction", () => {
    const initialState = {
      transactions: [sampleTransaction],
    };

    const updatedTransaction = {
      ...sampleTransaction,
      title: "Dinner",
      amount: 500,
    };

    const result = transactionReducer(
      initialState,
      updateTransaction(updatedTransaction)
    );

    expect(result.transactions[0].title).toBe("Dinner");
    expect(result.transactions[0].amount).toBe(500);
    expect(result.transactions).toHaveLength(1);
  });

  it("should delete a transaction", () => {
    const initialState = {
      transactions: [sampleTransaction],
    };

    const result = transactionReducer(
      initialState,
      deleteTransaction("txn-001")
    );

    expect(result.transactions).toHaveLength(0);
  });

  it("should not change data when deleting an unknown ID", () => {
    const initialState = {
      transactions: [sampleTransaction],
    };

    const result = transactionReducer(
      initialState,
      deleteTransaction("unknown-id")
    );

    expect(result.transactions).toEqual(
      initialState.transactions
    );
  });

});