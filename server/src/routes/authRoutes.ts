import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import {
  sendVerificationOtpController,
  verifyEmailOtpController,
} from "../controllers/emailVerification.js";
import { verifyEmailOtpValidation } from "../validations/validations.js";

const router = Router();

router.post("/send-otp", authMiddleware, sendVerificationOtpController);
router.post("/verify-otp", authMiddleware, validate(verifyEmailOtpValidation), verifyEmailOtpController);


export default router;