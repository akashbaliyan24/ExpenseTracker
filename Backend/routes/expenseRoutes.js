import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {addExpense,getAllExpense,deleteExpense,downloadExpenseExcel} from "../controllers/expenseController.js"

const Router = express.Router();

Router.post("/add",protect,addExpense)
Router.get("/get",protect,getAllExpense)
Router.delete("/:id",protect,deleteExpense)
Router.get("/download",protect,downloadExpenseExcel)


export default Router;