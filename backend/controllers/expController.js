import expense from "../models/expense.js";
export const transactions = async (req, res) => {
  const { title, amount, type, category } = req.body;
  if (!title || !amount || !type || !category) {
    return res.json({ success: false, message: "missing details" });
  }
  try {
    const expenses = new expense({ title, amount, type, category });
    await expenses.save();
    return res.json({ success: true });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const allTransactions = async (req, res) => {
  try {
    const getexpense = await expense.find();
    res.json({
      success: true,
      expenses: getexpense,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getTransactionsById = async (req, res) => {
  try {
    const { id } = req.params;
    const getexpense = await expense.findById(id);
    if (!getexpense) {
      return res.json({
        success: false,
        message: "Transaction does not exist..",
      });
    }
    res.json({
      success: true,
      expenses: getexpense,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const UpdateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await expense.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    // or else do like this..
    // const { title, amount, type, category } = req.body;
    // if (title) transaction.title = title;
    // if (amount) transaction.amount = amount;
    // if (type) transaction.type = type;
    // if (category) transaction.category = category;
    if (!transaction) {
      return res.json({
        success: false,
        message: "Transaction not found",
      });
    }
    return res.json({
      success: true,
      transaction,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};
export const DeleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const expenseData = await expense.findById(id);

    if (!expenseData) {
      return res.json({
        success: false,
        message: "Transaction not found",
      });
    }

    await expense.findByIdAndDelete(id);

    return res.json({
      success: true,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export const getSummary= async(req,res)=>{
    try {
         const transactions = await expense.find();
         let totalIncome = 0;
         let totalExpense = 0;
         for (const transaction of transactions) {
           if (transaction.type === "income") {
             totalIncome += transaction.amount;
           } else if (transaction.type === "expense") {
             totalExpense += transaction.amount;
           }
         }
         const balance = totalIncome - totalExpense;
    return res.json({
      success: true,
      totalIncome,
      totalExpense,
      balance,
    });
    } catch (error) {
         return res.json({
           success: false,
           message: error.message,
         });
    }
   
}
