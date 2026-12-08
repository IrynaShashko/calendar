import express from "express";

import { login, logout, profile, register } from "../controllers/authController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { dbMiddleware } from "../middlewares/dbMiddleware.js";

const router = express.Router();

router.post("/register", dbMiddleware, register);
router.post("/login", dbMiddleware, login);
router.post("/logout", authMiddleware, logout);
router.get("/profile", authMiddleware, dbMiddleware, profile);

export default router;