
import mongoose, { Schema, Document } from "mongoose";

export interface IExpense extends Document {
    name: string;
    amount: number;
    category: string;
    date: Date;
}

const expenseSchema = new Schema<IExpense>({
    name: {
        type: String,
        required: true,
        trim: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        required: true,
        enum: ["Food", "Transport", "Study", "Other"]
    },

    date: {
        type: Date,
        default: Date.now
    }
});

export const ExpenseModel = mongoose.model<IExpense>(
    "Expense",
    expenseSchema
);
import { Request, Response } from "express";

import {
    getAllExpenses,
    addExpense,
    deleteExpense
} from "../DB/DBrepository/expense.repository";

// GET: Get all expenses
export const getExpenses = async (req: Request, res: Response) => {
    try {
        const expenses = await getAllExpenses();

        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({ message: "Failed to get expenses" });
    }
};

// POST: Add new expense
export const createExpense = async (req: Request, res: Response) => {
    try {
        const expense = await addExpense(req.body);

        res.status(201).json(expense);

    } catch (error) {
        res.status(500).json({ message: "Failed to add expense" });
    }
};

// DELETE: Delete expense
export const removeExpense = async (req: Request, res: Response) => {
    try {
const id = req.params.id;

if (typeof id !== "string") {
    res.status(400).json({ message: "Invalid expense ID" });
    return;
}

const expense = await deleteExpense(id);
        if (!expense) {
            res.status(404).json({ message: "Expense not found" });
            return;
        }

        res.status(200).json({ message: "Expense deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete expense" });
    }
};