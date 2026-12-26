import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import {
  sendVerificationOtpController,
  verifyEmailOtpController,
} from "../controllers/emailVerification.js";
import { verifyEmailOtpValidation } from "../validations/validations.js";
import authorizeRoles from "../middleware/authorizeRoles.js";
import { BrandProfileValidation, CreatorProfileValidation, updateBrandProfileValidation, updateCreatorProfileValidation } from "../middleware/profileValidation.js";
import { createBrandProfile, createCreatorProfile, updateBrandProfile, updateCreatorProfile } from "../controllers/profileController.js";
import { getCurrentUserController } from "../controllers/authController.js";

const router = Router();
router.get("/me", authMiddleware, getCurrentUserController);
router.post("/send-otp", authMiddleware, sendVerificationOtpController);
router.post("/verify-otp", authMiddleware, validate(verifyEmailOtpValidation), verifyEmailOtpController);
router.post("/creator/profile",
  authMiddleware,
  validate(CreatorProfileValidation),
  authorizeRoles("influencer"),
  createCreatorProfile
);
router.patch("/creator/update-profile",
  authMiddleware,
  validate(updateCreatorProfileValidation),
  authorizeRoles("influencer"),
  updateCreatorProfile
);
router.post("/brand/profile",
  authMiddleware,
  validate(BrandProfileValidation),
  authorizeRoles("brand"),
  createBrandProfile
);
router.patch("/brand/update-profile",
  authMiddleware,
  validate(updateBrandProfileValidation),
  authorizeRoles("brand"),
  updateBrandProfile
);


export default router;