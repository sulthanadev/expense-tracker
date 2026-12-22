import React from "react";

const Summary = ({ transactions }) => {
  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((add, item) => add + Number(item.amount), 0);
  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);
  const totalBalance = totalIncome - totalExpense;
  return (
    <>
      <div className="summary-container">
        <div className="summary-card">
          <h3>Total Balance</h3>
          <h3>₹{totalBalance}</h3>
        </div>

        <div className="summary-card">
          <h3>Total Income</h3>
          <h3>₹{totalIncome}</h3>
        </div>

        <div className="summary-card">
          <h3>Total Expenses</h3>
          <h3>₹{totalExpense}</h3>
        </div>
      </div>
    </>
  );
};

export default Summary;
