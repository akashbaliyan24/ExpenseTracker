import { Expense } from "../models/Expense.js";
import { Income } from "../models/Income.js";
import mongoose from "mongoose";
import { isValidObjectId,Types } from "mongoose";
export const getDashboardData = async(req,res)=> {
    try {
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(String(userId))

        // fetch total income and expense 
        const totalIncome = await Income.aggregate([
            {$match: {userId : userObjectId}},
            {$group:{_id:null,total:{$sum : "$amount"}}},
        ]);
        console.log("TotalIncome",{totalIncome,userId:isValidObjectId(userId)});

        const totalExpense = await Expense.aggregate([
            {$match : {userId:userObjectId}},
            {$group:{_id:null,total:{$sum:"$amount"}}},
        ]);

        console.log("TotalExpense",{totalExpense,userId:isValidObjectId(userId)});

        // get income transaction in the last 60 days 

        const last60DaysIncomeTransaction = await Income.find({
            userId,
            date:{$gte:new Date(Date.now()-60*24*60*60*1000)}
        }).sort({date:-1});

        // Get total income for last 60 days 

        const incomeLast60Days = last60DaysIncomeTransaction.reduce((sum,transaction)=> sum + transaction.amount,0);

        // get expense transcation in the last 30 days 
        const last30DaysExpenseTransactions = await Expense.find({
            userId,
            date:{$gte : new Date(Date.now()-30*24*60*60*1000)},
        }).sort({date:-1});

        //Get total expenses for last 30 days 
        const expenseLast30Days = last30DaysExpenseTransactions.reduce((sum,transaction)=> sum+transaction.amount,0);

        // Fetch last 5 transactions (income + expense )

        const lastTransactions =[
            ...(await Income.find({userId}).sort({date:-1}).limit(5)).map(
                (txn)=>({
                    ...txn.toObject(),
                    type:"income",
                })
            ),
            ...(await Expense.find({userId}).sort({date:-1}).limit(5)).map(
                (txn) => ({
                    ...txn.toObject(),
                    type:"expense",
                })
            ),
        ].sort((a,b) => b.date -a.date) ;  // sort latest first

        // final response 
        res.json({
            totalBalance : (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0),
            totalIncome:totalIncome[0]?.total || 0,
            totalExpenses : totalExpense[0]?.total || 0,
            last30DaysExpenses:{
                total:expenseLast30Days,
                transactions:last30DaysExpenseTransactions,
            },
            last60DaysIncome : {
                total:incomeLast60Days,
                transactions:last60DaysIncomeTransaction,
            },
            recentTransactions:lastTransactions,
        });
    } catch (error) {
         res.status(500).json({message:"Server Error",error})
    }
}