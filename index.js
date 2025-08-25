import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import expenseRoutes from "./routes/expenseRoutes.js";


// Load env variables
dotenv.config();

// express app instance
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/expenses", expenseRoutes);  // /expenses endpoint

const PORT = process.env.PORT || 5000;  // port set

// Server & DB connect
mongoose.connect(process.env.MONGO_URI)   // mongodb connect
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log(err));  // error handle