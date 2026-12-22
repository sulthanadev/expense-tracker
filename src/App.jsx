import React, { useState, useEffect } from "react";
import apiRequest from "./apiRequest";
import Headers from "./Components/Headers";
import Summary from "./Components/Summary";
import TrasactionItem from "./Components/TrasactionItem";
import TrasactionList from "./Components/TrasactionList";
const API_URL = "http://localhost:3500/transactions";
const App = () => {
  const [transactions, setTransactions] = useState([]);
  const fetchTransactions = async () => {
    console.log("fetchTransactions is running");
    try {
      const response = await apiRequest(
        API_URL,
        undefined,
        "Failed to fetch transactions",
      );
      console.log("API response:", response);

      const data = await response.json();
      console.log("Transaction data:", data);
      setTransactions(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchTransactions();
  }, []);
  return (
    <>
      <Headers />
      <Summary transactions={transactions} />

      <TrasactionItem
        transactions={transactions}
        setTransactions={setTransactions}
      />
      <TrasactionList
        transactions={transactions}
        setTransactions={setTransactions}
      />
    </>
  );
};

export default App;
