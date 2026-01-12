import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getDashboardData } from "../controllers/dashboardController.js";
const Router = express.Router();

Router.get("/",protect,getDashboardData);
export default Router;