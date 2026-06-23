import  express from "express"
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import expRoute from "./routes/expenseRoute.js";
dotenv.config();
const app=express();
app.use(express.json());
connectDB();
app.use(cors());
const PORT =  process.env.PORT || 3000;
app.get('/',(req,res)=>{
     res.send("Hello World");
})
app.use("/api", expRoute);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
