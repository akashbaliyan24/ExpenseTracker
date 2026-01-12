import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import path from "path"
// import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoutes.js"
import incomeRoutes from "./routes/incomeRoutes.js"
import expenseRoutes from "./routes/expenseRoutes.js"
import dashboardRoutes from "./routes/dashboardRoutes.js";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
// Load environment variables
const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";
dotenv.config({ path: envFile })

const app = express();
// app.use(express.urlencoded({extended:true}))


// middleware to handle cors 
app.use(
    cors(
        {
            origin: process.env.CLIENT_URL || "*",
            methods: ["GET", "POST", "PUT", "DELETE"],
            allowedHeaders: ['Content-Type', "Authorization"],
            credentials: true,
        })
);

// app.use(cookieParser());
app.use(express.json());

const port = process.env.PORT;
app.get("/", (req, res) => {
    res.send("hello guys, Welcome to Expense-tracker app");
})

app.use("/api/v1/auth",authRoute)
app.use("/api/v1/income",incomeRoutes)
app.use("/api/v1/expense",expenseRoutes)
app.use("/api/v1/dashboard",dashboardRoutes)
//Serve uploads folder
app.use("/uploads",express.static(path.join(__dirname,"uploads")))
const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        })
    } catch (error) {
        console.error("failed to start server:", error)
    }
}

startServer()