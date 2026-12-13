
import type { Request, Response } from "express";
import catchAsync from "../utils/catchAsync.js";
import ApiResponse from "../utils/ApiResponse.js";
import sendVerificationOtp from "../services/emailVerificationService.js";
import verifyEmailOtp from "../services/verifyEmailOtpService.js";

export const sendVerificationOtpController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = req.user!.userId;

        await sendVerificationOtp(userId);

        res.status(200).json({
            success: true,
            message: "Verification OTP sent successfully",
        });
    }
);

export const verifyEmailOtpController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = req.user!.userId;
        const { otp } = req.body;

        await verifyEmailOtp(userId, otp);

        res.status(200).json({
            success: true,
            message: "Email verified successfully",
        });
    }
);
