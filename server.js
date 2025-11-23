import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import cors from "cors";
import { auth } from "./config/auth.js";
import { toNodeHandler } from "better-auth/node"; 
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
connectDB();
app.use("/api/auth", toNodeHandler(auth));

const PORT = process.env.PORT || 5000;




app.get("/", (req, res) => {
    res.send("API is running...");
});
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})