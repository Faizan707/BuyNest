import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export type AuthPayload = {
  userId: string;
  isSeller: boolean;
};

export type AuthRequest = Request & {
  user?: AuthPayload;
};

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      data: null,
      message: "Unauthorized",
      statusCode: 401,
    });
  }

  const token = header.split(" ")[1];
  const secret = process.env.JWT_SECRET || "buynest_jwt_secret_change_me";

  try {
    const decoded = jwt.verify(token, secret) as AuthPayload;
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({
      data: null,
      message: "Invalid or expired token",
      statusCode: 401,
    });
  }
}

export function sellerMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  if (!req.user?.isSeller) {
    return res.status(403).json({
      data: null,
      message: "Seller account required",
      statusCode: 403,
    });
  }

  next();
}
