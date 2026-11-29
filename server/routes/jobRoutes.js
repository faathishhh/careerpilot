import express from "express";
import { addJobApplication, deleteJobApplication, getJobApplications, updateJobApplication } from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";



const router = express.Router();

router.use(authMiddleware);
router.post("/", addJobApplication);
router.get("/", getJobApplications);
router.put("/:id",updateJobApplication );
router.delete("/:id",deleteJobApplication );


export default router;