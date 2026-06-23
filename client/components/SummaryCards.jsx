import React from "react";

const SummaryCards = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-gray-500">Income</h3>
        <p className="text-2xl font-bold">₹{summary.totalIncome}</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-gray-500">Expense</h3>
        <p className="text-2xl font-bold">₹{summary.totalExpense}</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-gray-500">Balance</h3>
        <p className="text-2xl font-bold">₹{summary.balance}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
