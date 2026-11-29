import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";
import cookieParser from "cookie-parser";
import authMiddleware from "./middleware/authMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./config/db.js";
import jobRoutes from "./routes/jobRoutes.js";
import dashboardRoutes from "./routes/dashBoardRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";



dotenv.config();

dns.setServers(["8.8.8.8"]);

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

connectDB();

app.use(authRoutes);
app.use("/jobs", jobRoutes);
app.use("/dashboard", dashboardRoutes)
app.use("/resume", resumeRoutes);

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CareerPilot API is running"
    });
});

app.get("/profile", authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to your CareerPilot profile!",
        userId: req.userId
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});