import express from "express";
import { generateTask} from "../controllers/aiController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post('/generate-task',generateTask);

export default router;