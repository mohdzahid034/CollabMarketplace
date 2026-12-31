import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import authorizeRoles from "../middleware/authorizeRoles.js";

import {createCreatorProfile, getCreatorProfile, updateCreatorProfile } from "../controllers/profileController.js";
import { CreatorProfileValidation, updateCreatorProfileValidation } from "../middleware/profileValidation.js";

// Profile Routes
export const creatorProfileRoutes = Router();
creatorProfileRoutes.use(authMiddleware);

creatorProfileRoutes.post("/profile", validate(CreatorProfileValidation), 
  authorizeRoles("influencer"), createCreatorProfile);

creatorProfileRoutes.get("/my-profile", authorizeRoles("influencer"), getCreatorProfile)

creatorProfileRoutes.patch("/update-profile", validate(updateCreatorProfileValidation), 
  authorizeRoles("influencer"), updateCreatorProfile);