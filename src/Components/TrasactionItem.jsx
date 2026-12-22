import React, { useState } from "react";
const TrasactionItem = ({ transactions, setTransactions }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !amount || !date) return;
    const transaction = {
      title,
      amount,
      type,
      category,
      date,
    };
    const response = await fetch("http://localhost:3500/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
    });
    const savedTransaction = await response.json();
    setTransactions([...transactions, savedTransaction]);
    setTitle("");
    setAmount("");
    setType("Expense");
    setCategory("Food");
    setDate("");
  };
  return (
    <>
      <form className="transaction-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Transaction Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="type">Type</label>
          <select
            id="type"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="hospital">Hospital</option>
            <option value="groceries">Groceries</option>
            <option value="salary">Salary</option>
          </select>
        </div>
        <div>
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <button type="submit">Add Transaction</button>
      </form>
    </>
  );
};

export default TrasactionItem;
