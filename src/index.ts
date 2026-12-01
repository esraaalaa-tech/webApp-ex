
import express from "express";
import cors from "cors";
import { connectDB } from "./DB/connection.db";
import expenseRouter from "./modules/expense.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRouter);

const PORT = 3000;

const startServer = async (): Promise<void> => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT} 🚀`);
    });
};

startServer();
