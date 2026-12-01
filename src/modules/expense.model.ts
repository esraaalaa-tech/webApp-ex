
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

export const ExpenseModel =
    mongoose.models.Expense as mongoose.Model<IExpense> ||
    mongoose.model<IExpense>("Expense", expenseSchema);
