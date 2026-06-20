import express from "express"
import {
  transactions,
  allTransactions,
  getTransactionsById,
  UpdateTransaction,
  DeleteTransaction,
  getSummary,
} from "../controllers/expController.js";
const expRoute= express.Router();

expRoute.post("/transactions", transactions);
expRoute.get("/transactions", allTransactions);
expRoute.get("/transactions/summary", getSummary);
expRoute.get("/transactions/:id", getTransactionsById);
expRoute.patch("/transactions/:id", UpdateTransaction);
expRoute.delete("/transactions/:id", DeleteTransaction);



export default expRoute;
