import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createResume, getResume, updateResume } from "../controllers/resumeControllers.js";



const router = express.Router();

router.use(authMiddleware);
router.post("/", createResume);
router.get("/", getResume);
router.put("/",updateResume );


export default router;