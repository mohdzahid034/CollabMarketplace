import jwt from "jsonwebtoken";
import env from "../config/env.js";
import type { UserRole } from "../models/user.js";

const generateAccessToken = (userId: string, role: UserRole): string => {
    return jwt.sign(
        { userId, role },
        env.JWT_SECRET,
        { expiresIn: "15m" }
    );
};

export default generateAccessToken;