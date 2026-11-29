import express from "express";
import { getMe, loginUser, logoutUser, registerUser } from "../controllers/authCOntrollers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me",authMiddleware, getMe);

export default router;