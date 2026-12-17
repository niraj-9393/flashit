import { NextFunction, Request, Response } from "express";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    req.userId = "6b22cb438fc14b54fb2d54bb";

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "User authentication failed!",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};