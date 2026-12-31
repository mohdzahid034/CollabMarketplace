import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import authorizeRoles from "../middleware/authorizeRoles.js";
import { BrandProfileValidation, updateBrandProfileValidation } from "../middleware/profileValidation.js";
import { createBrandProfile, getBrandProfile, updateBrandProfile } from "../controllers/profileController.js";

export const brandProfileRoutes = Router()
// Profile Routes
brandProfileRoutes.use(authMiddleware);
brandProfileRoutes.post("/profile", validate(BrandProfileValidation), 
  authorizeRoles("brand"), createBrandProfile);

brandProfileRoutes.get("/my-profile", authorizeRoles("brand"), getBrandProfile)

brandProfileRoutes.patch("/update-profile", validate(updateBrandProfileValidation), 
  authorizeRoles("brand"), updateBrandProfile);

