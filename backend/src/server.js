import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import transactionsRoutes from "./routes/transactions.js";
import categoriesRoutes from "./routes/categories.js";
import budgetsRoutes from "./routes/budgets.js";
import savingsGoalsRoutes from "./routes/savingsGoals.js";
import dashboardRoutes from "./routes/dashboard.js";
import reportsRoutes from "./routes/reports.js";
import auth from "./middleware/auth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/auth", authRoutes);
app.use("/profile", auth, profileRoutes);
app.use("/transactions", auth, transactionsRoutes);
app.use("/categories", auth, categoriesRoutes);
app.use("/budgets", auth, budgetsRoutes);
app.use("/savings-goals", auth, savingsGoalsRoutes);
app.use("/dashboard", auth, dashboardRoutes);
app.use("/reports", auth, reportsRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
