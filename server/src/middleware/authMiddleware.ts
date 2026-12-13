import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import env from "../config/env.js";
import AppError from "../utils/AppError.js";
import type { UserRole } from "../models/user.js";

const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new AppError("Authentication required", 401));
    }

    const token = authHeader.slice(7);

    try {
        const decoded = jwt.verify(token, env.JWT_SECRET, {
            algorithms: ["HS256"],
        });

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string" ||
            !["influencer", "brand", "admin"].includes(String(decoded.role))
        ) {
            return next(new AppError("Invalid token payload", 401));
        }

        const userId = decoded.userId;
        const role = decoded.role as UserRole;

        req.user = {
            userId,
            role
        };

        next();

    } catch {
        next(new AppError("Invalid or expired token", 401));
    }
};

export default authMiddleware;