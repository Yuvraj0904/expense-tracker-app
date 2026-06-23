import React from "react";
import axios from "axios";
const TransactionList = ({
  transactions,
  fetchTransactions,
  fetchSummary,
  setEditingTransaction,
}) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/transactions/${id}`);

      await fetchTransactions();
      await fetchSummary();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2>Transactions</h2>
      {transactions.map((transaction) => (
        <div
          key={transaction._id}
          className="border-b py-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold">{transaction.title}</h3>

            <p className="text-gray-500">{transaction.category}</p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-bold">₹{transaction.amount}</p>

            <button
              onClick={() => handleDelete(transaction._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
            <div className="flex items-center gap-3">
              <p className="font-bold">₹{transaction.amount}</p>

              <button
                onClick={() => setEditingTransaction(transaction)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
