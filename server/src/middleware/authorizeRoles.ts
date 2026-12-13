import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "../models/user.js";
import AppError from "../utils/AppError.js";

const authorizeRoles = (
    ...roles: UserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new AppError("Authentication required", 401)
        }

        if (!roles.includes(req.user.role)) {
            throw new AppError("You are not allowed to access this resource", 403)
        }

        next();
    };
}
export default authorizeRoles;