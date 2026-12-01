import { Router } from "express";

import {
    getExpenses,
    createExpense,
    removeExpense
} from "./expense.controller";

const expenseRouter = Router();

expenseRouter.get("/", getExpenses);

expenseRouter.post("/", createExpense);

expenseRouter.delete("/:id", removeExpense);

export default expenseRouter;