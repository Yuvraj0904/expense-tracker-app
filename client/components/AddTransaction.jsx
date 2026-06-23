import React, { useState,useEffect } from "react";
import axios from "axios";
const AddTransaction = ({
  fetchTransactions,
  fetchSummary,
  editingTransaction,
  setEditingTransaction,
}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
  if (editingTransaction) {
    await axios.patch(
      `http://localhost:3000/api/transactions/${editingTransaction._id}`,
      {
        title,
        amount,
        type,
        category,
      },
    );

    setEditingTransaction(null);
  } else {
    await axios.post("http://localhost:3000/api/transactions", {
      title,
      amount,
      type,
      category,
    });
  }
      await fetchTransactions();
      await fetchSummary();

      setTitle("");
      setAmount("");
      setType("");
      setCategory("");
    } catch (error) {
      console.log(error);
    }
  };
useEffect(() => {
  if (editingTransaction) {
    setTitle(editingTransaction.title);
    setAmount(editingTransaction.amount);
    setType(editingTransaction.type);
    setCategory(editingTransaction.category);
  }
}, [editingTransaction]);
  return (
    <div>
      <form
        onSubmit={handleAdd}
        className="bg-white shadow-md rounded-lg p-6 mb-8"
      >
        <input
          className="border p-2 rounded w-full mb-3"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <input
          className="border p-2 rounded w-full mb-3"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />

        <select
          className="border p-2 rounded w-full mb-3"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Select Type</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          className="border p-2 rounded w-full mb-3"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded"
        >
          {editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
