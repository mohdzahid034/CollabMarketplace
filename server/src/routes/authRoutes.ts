import { Router } from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import authorizeRoles from "../middleware/authorizeRoles.js";

import {
  sendVerificationOtpController,
  verifyEmailOtpController,
} from "../controllers/emailVerification.js";
import { verifyEmailOtpValidation } from "../validations/validations.js";
import { getCurrentUserController } from "../controllers/authController.js";

export const authRoutes = Router();
authRoutes.get("/me", authMiddleware, getCurrentUserController);
authRoutes.post("/send-otp", authMiddleware, sendVerificationOtpController);
authRoutes.post("/verify-otp", authMiddleware, validate(verifyEmailOtpValidation), verifyEmailOtpController);



