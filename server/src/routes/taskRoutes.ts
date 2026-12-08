import express from "express";
import {
  createTask,
  deleteTask,
  getAllTasks,
  updateTask,
} from "../controllers/taskController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { dbMiddleware } from "../middlewares/dbMiddleware.js";

const router = express.Router();

router.use(authMiddleware, dbMiddleware);

router.get("/", getAllTasks);
router.post("/", createTask);
router.delete("/:id", deleteTask);
router.patch("/:id", updateTask);

export default router;
