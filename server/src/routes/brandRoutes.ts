import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import authorizeRoles from "../middleware/authorizeRoles.js";
import { BrandProfileValidation, updateBrandProfileValidation } from "../middleware/profileValidation.js";
import { createBrandProfile, getBrandProfile, updateBrandProfile } from "../controllers/profileController.js";
import { createCampaignValidation, updateCampaignValidation } from "../validations/campaignValidation.js";
import { createCampaignController, deleteCampaignController, getCampaignByIdController, 
    getMyCampaignsController, updateCampaignController } from "../controllers/campaignController.js";

export const brandProfileRoutes = Router()
// Profile Routes
brandProfileRoutes.use(authMiddleware);
brandProfileRoutes.post("/profile", validate(BrandProfileValidation), 
  authorizeRoles("brand"), createBrandProfile);

brandProfileRoutes.get("/my-profile", authorizeRoles("brand"), getBrandProfile)

brandProfileRoutes.patch("/update-profile", validate(updateBrandProfileValidation), 
  authorizeRoles("brand"), updateBrandProfile);


// Campaign Routes
export const campaignRoutes = Router()
campaignRoutes.use(authMiddleware);
campaignRoutes.post("/", authorizeRoles("brand"), validate(createCampaignValidation), createCampaignController)
campaignRoutes.get("/my-campaigns", authorizeRoles("brand"), getMyCampaignsController)
campaignRoutes.get("/:campaignId", getCampaignByIdController)
campaignRoutes.patch("/:campaignId", validate(updateCampaignValidation), authorizeRoles("brand"), updateCampaignController)
campaignRoutes.delete("/:campaignId", authorizeRoles("brand"), deleteCampaignController)