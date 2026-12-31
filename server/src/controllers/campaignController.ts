
import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Campaign from "../models/campaign.js";
import BrandProfile from "../models/brandProfile.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";


// CREATE CAMPAIGN
export const createCampaignController = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.user!.userId;

        const brandProfile = await BrandProfile.findOne({
            user: userId,
        });

        if (!brandProfile) {
            return next(
                new AppError("Brand profile not found. Complete your profile first.", 404)
            );
        }

        const {
            title,
            description,
            category,
            niches,
            platforms,
            budget,
            deliverables,
            applicationDeadline,
            startDate,
            endDate,
        } = req.body;

        const campaign = await Campaign.create({
            brand: brandProfile._id,
            title,
            description,
            category,
            niches,
            platforms,
            budget,
            deliverables,
            applicationDeadline,
            startDate,
            endDate,
        });

        return res.status(201).json({
            success: true,
            message: "Campaign created successfully.",
            data: campaign,
        });
    }
);

// GET MY CAMPAIGNS
export const getMyCampaignsController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = req.user!.userId;

        const brandProfile = await BrandProfile.findOne({
            user: userId,
        }).select("_id");

        if (!brandProfile) {
            throw new AppError("Brand profile not found.", 404);
        }

        const campaigns = await Campaign.find({
            brand: brandProfile._id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Your campaigns retrieved successfully.",
            results: campaigns.length,
            data: campaigns,
        });
    }
);

// GET CAMPAIGN BY ID
export const getCampaignByIdController = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.user!.userId;
        const campaignId = req.params.campaignId;

        const brandProfile = await BrandProfile.findOne({
            user: userId,
        }).select("_id");

        if (!brandProfile) {
            throw new AppError("Brand profile not found.", 404);
        }

        if (typeof campaignId !== "string" ||
            !mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        if (!mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        const campaign = await Campaign.findById(campaignId).populate(
            "brand",
            "companyName logo industry location"
        );

        if (!campaign) {
            return next(new AppError("Campaign not found.", 404));
        }

        return res.status(200).json({
            success: true,
            message: "Campaign retrieved successfully.",
            data: campaign,
        });
    }
);

// UPDATE CAMPAIGN
export const updateCampaignController = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.user!.userId;
        const campaignId = req.params.campaignId;

        if (typeof campaignId !== "string" ||
            !mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        if (!mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        const brandProfile = await BrandProfile.findOne({
            user: userId,
        }).select("_id");

        if (!brandProfile) {
            return next(new AppError("Brand profile not found.", 404));
        }

        const campaign = await Campaign.findOne({
            _id: campaignId,
            brand: brandProfile._id,
        });

        if (!campaign) {
            return next(new AppError("Campaign not found.", 404));
        }

        const updatedData = {
            ...campaign.toObject(),
            ...req.body,
            budget: {
                ...campaign.budget,
                ...(req.body.budget ?? {}),
            },
        };

        if (
            updatedData.applicationDeadline > updatedData.startDate ||
            updatedData.startDate >= updatedData.endDate
        ) {
            return next(
                new AppError(
                    "Invalid campaign dates. Deadline must be on or before start date, and end date must be after start date.",
                    400
                )
            );
        }

        const { budget, ...otherUpdates } = req.body;

        Object.assign(campaign, otherUpdates);

        if (budget) {
            campaign.budget = {
                ...campaign.budget,
                ...budget,
            };
        }

        await campaign.save();

        return res.status(200).json({
            success: true,
            message: "Campaign updated successfully.",
            data: campaign,
        });
    }
);

// DELETE CAMPAIGN
export const deleteCampaignController = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.user!.userId;
        const campaignId = req.params.campaignId;

        if (typeof campaignId !== "string" ||
            !mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        if (!mongoose.Types.ObjectId.isValid(campaignId)) {
            return next(new AppError("Invalid campaign ID.", 400));
        }

        const brandProfile = await BrandProfile.findOne({
            user: userId,
        }).select("_id");

        if (!brandProfile) {
            return next(new AppError("Brand profile not found.", 404));
        }

        const campaign = await Campaign.findOneAndDelete({
            _id: campaignId,
            brand: brandProfile._id,
        });

        if (!campaign) {
            return next(new AppError("Campaign not found.", 404));
        }

        return res.status(200).json({
            success: true,
            message: "Campaign deleted successfully.",
        });
    }
);
