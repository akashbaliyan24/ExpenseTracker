import express from "express"
import { getAllIncome,addIncome,deleteIncome,downloadIncomeExcel} from "../controllers/incomeController.js";
import { protect } from "../middleware/authMiddleware.js";
const Router = express.Router();
Router.post("/add",protect,addIncome)
Router.get("/get",protect,getAllIncome)
Router.get("/downloadExcel",protect,downloadIncomeExcel)
Router.delete("/:id",protect,deleteIncome)

export default Router;
