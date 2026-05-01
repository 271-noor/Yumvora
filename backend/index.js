import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";


const app = express();

const port = process.env.PORT || 5000;

// ye backend and frontend ke beech me communication ke liye cors middleware use krna hoga
app.use(cors({
    origin: "http://localhost:5173", // frontend ka url
    credentials: true // cookies ko allow krne ke liye
}))

// global middleware for parsing json data
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)

// Sever connection and Database connection
app.listen(port, () => {
    connectDb()
    console.log(`Server is started at ${port}`);
});

