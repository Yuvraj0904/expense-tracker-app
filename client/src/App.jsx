import React, { useState, useEffect } from "react";
import axios from "axios";
import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";
import SummaryCards from "../components/SummaryCards";
const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });
  const fetchSummary = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/transactions/summary",
      );
      setSummary({
        totalIncome: response.data.totalIncome,
        totalExpense: response.data.totalExpense,
        balance: response.data.balance,
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchTransactions();
    fetchSummary();
  }, []);
  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/transactions",
      );

      setTransactions(response.data.expenses);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-indigo-50 to-purple-100 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-8 text-amber-800">
          Expense Tracker
        </h1>
        <SummaryCards summary={summary} />

        <AddTransaction
          editingTransaction={editingTransaction}
          setEditingTransaction={setEditingTransaction}
          fetchTransactions={fetchTransactions}
          fetchSummary={fetchSummary}
        />

        <TransactionList
          transactions={transactions}
          setEditingTransaction={setEditingTransaction}
          fetchTransactions={fetchTransactions}
          fetchSummary={fetchSummary}
        />
      </div>
    </div>
  );
};

export default App;
