import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import path from "path"
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoutes.js"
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