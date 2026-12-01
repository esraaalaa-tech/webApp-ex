import { ExpenseModel } from "../../modules/expense.model";

export const getAllExpenses = async () => {
    return await ExpenseModel.find();
};

export const addExpense = async (expenseData: {
    name: string;
    amount: number;
    category: string;
}) => {
    return await ExpenseModel.create(expenseData);
};

export const deleteExpense = async (id: string) => {
    return await ExpenseModel.findByIdAndDelete(id);
};