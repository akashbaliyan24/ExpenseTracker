import xlsx from "xlsx"
import { Expense } from "../models/Expense.js"

export const addExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const { category, icon, amount, date } = req.body;
        //validation: check for missing field 
        if (!category || !amount) {
            return res.status(400).json({ message: "All field required" });
        }
        const newExpense = new Expense({
            userId,
            amount,
            icon,
            date: date ? new Date(date) : new Date(),
            category,
        })

        await newExpense.save();
        res.status(201).json(newExpense)
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        })
    }
};
// get all expenses
export const getAllExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const expenses = await Expense.find({ userId }).sort({ date: -1 });
        res.json(expenses)
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            Error: error.message
        })
    }
};

export const deleteExpense = async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Expense deleted successfully" });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};

export const downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 });

        // prepare data for excel 
        const data = expense.map((item) => ({
            Category: item.category,
            Amount: item.amount,
            Date: item.date,
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense")
        xlsx.writeFile(wb, "expense_details.xlsx");
        res.download('expense_details.xlsx')
    } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }
};


