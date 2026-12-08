import { NextFunction, Request, Response } from "express";

import { connectDB } from "../config/db.js";

export const dbMiddleware = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await connectDB();
  } catch (err) {
    console.error("DB Error:", err);
    return res.status(503).json({ message: "Database unavailable" });
  }
  next();
};
