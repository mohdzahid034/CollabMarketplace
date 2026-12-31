import type { Request, Response } from "express";
import CreatorProfile from "../models/creatorProfile.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";
import BrandProfile from "../models/brandProfile.js";


// creator Profile Routes
export const createCreatorProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    // 1. Prevent duplicate profiles for the same user (409 Conflict)
    const existingProfile = await CreatorProfile.findOne({ user: userId });
    if (existingProfile) {
      throw new AppError("Creator profile already exists for this user", 409);
    }

    // 2. Create profile and handle MongoDB duplicate-key error (11000) for simultaneous requests
    let newCreatorProfile;
    try {
      newCreatorProfile = await CreatorProfile.create({
        ...req.body,
        user: userId,
      });
    } catch (error: unknown) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === 11000
      ) {
        {
          throw new AppError("Creator profile already exists for this user", 409);
        }
        throw error;
      }


    }
    return res.status(201).json({
      success: true,
      message: "Creator profile created successfully",
      data: newCreatorProfile,
    });
  }
);

export const updateCreatorProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    const profile = await CreatorProfile.findOneAndUpdate(
      { user: userId },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!profile) {
      throw new AppError("Creator profile not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Creator profile updated successfully",
      data: profile,
    });
  }
);

export const getCreatorProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    const creatorProfile = await CreatorProfile.findOne({
      user: userId,
    })

    if (!creatorProfile) {
      throw new AppError("Creator profile not found.", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully.",
      data: creatorProfile,
    });
  }
);


// Brand Profile Routes
export const createBrandProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    // 1. Prevent duplicate profiles for the same user (409 Conflict)
    const existingProfile = await BrandProfile.findOne({ user: userId });
    if (existingProfile) {
      throw new AppError("Brand profile already exists for this user", 409);
    }

    // 2. Create profile and handle MongoDB duplicate-key error (11000) for simultaneous requests
    let newBrandProfile;
    try {
      newBrandProfile = await BrandProfile.create({
        ...req.body,
        user: userId,
      });
    } catch (error: unknown) {
      if (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === 11000) {
        {
          throw new AppError("Brand profile already exists for this user", 409);
        }
      }
      throw error;

    }
    return res.status(201).json({
      success: true,
      message: "Brand profile created successfully",
      data: newBrandProfile,
    });
  }
);

export const updateBrandProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    const profile = await BrandProfile.findOneAndUpdate(
      { user: userId },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!profile) {
      throw new AppError("Brand profile not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Brand profile updated successfully",
      data: profile,
    });
  }
) 

export const getBrandProfile = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    const brandProfile = await BrandProfile.findOne({
      user: userId,
    })

    if (!brandProfile) {
      throw new AppError("Brand profile not found.", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully.",
      data: brandProfile,
    });
  }
);
