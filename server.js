import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { createAuth } from "./config/auth.js";
import { toNodeHandler } from "better-auth/node";
import bookRoutes from "./routes/bookRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import copyRoutes from "./routes/copyRoutes.js";
dotenv.config();

const app = express();
app.use(express.json());

// CORS
app.use(cors({
  origin: ["http://localhost:5173",
  "https://lm-frontend-dusky.vercel.app"],

  credentials: true
}));

await connectDB(); // Connect DB first

const auth = createAuth(); // Initialize auth after DB connection

// Better Auth routes
app.use("/api/auth", toNodeHandler(auth));

app.use("/api/books", bookRoutes); 
app.use("/api/upload", uploadRoutes);
app.use("/api/copies", copyRoutes);
app.use("/api/members", memberRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
