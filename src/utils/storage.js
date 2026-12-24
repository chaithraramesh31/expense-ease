const STORAGE_KEY = "expense-ease-transactions-v1";

const isValidTransaction = (transaction) => {
  return (
    transaction !== null &&
    typeof transaction === "object" &&
    (
      typeof transaction.id === "string" ||
      typeof transaction.id === "number"
    ) &&
    typeof transaction.title === "string" &&
    Number.isFinite(transaction.amount) &&
    transaction.amount > 0 &&
    ["income", "expense"].includes(transaction.type) &&
    typeof transaction.category === "string" &&
    typeof transaction.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(transaction.date)
  );
};

export const loadTransactions = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return null;
    }

    const transactions = JSON.parse(savedData);

    if (
      !Array.isArray(transactions) ||
      !transactions.every(isValidTransaction)
    ) {
      throw new Error("Invalid transaction data");
    }

    return transactions;

  } catch (error) {
    console.warn("Failed to load transactions:", error);
    return null;
  }
};

export const saveTransactions = (transactions) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  } catch (error) {
    console.warn("Failed to save transactions:", error);
  }
};