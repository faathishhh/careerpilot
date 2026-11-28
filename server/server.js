import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();

dns.setServers(["8.8.8.8"]);

const app = express();

app.use(cors());
app.use(express.json());


connectDB()

app.use(authRoutes)

app.listen(5000, () => {
    console.log("server is running on port 5000");
});


