import User from "../models/user.js";
import AppError from "../utils/AppError.js";
import sendEmail from "./emailService.js";
import { generateOtp, hashOtp } from "../utils/otp.js";

const OTP_EXPIRY_MINUTES = 10;
const RESEND_COOLDOWN_SECONDS = 60;

const sendVerificationOtp = async (userId: string): Promise<void> => {
    const user = await User.findById(userId).select("email isEmailVerified");

    if (!user) {
        throw new AppError("User not found", 404);
    }

    if (user.isEmailVerified) {
        throw new AppError("Email is already verified", 400);
    }

    const otp = generateOtp();
    const otpHash = hashOtp(otp);

    const now = new Date();

    const expiresAt = new Date(
        now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000
    );

    const cooldownBefore = new Date(
        now.getTime() - RESEND_COOLDOWN_SECONDS * 1000
    );

    // Atomically enforce the resend cooldown.
    const result = await User.updateOne(
        {
            _id: userId,
            isEmailVerified: false,
            $or: [
                { emailVerificationOtpLastSentAt: { $exists: false } },
                { emailVerificationOtpLastSentAt: null },
                { emailVerificationOtpLastSentAt: { $lte: cooldownBefore } },
            ],
        },
        {
            $set: {
                emailVerificationOtpHash: otpHash,
                emailVerificationOtpExpiresAt: expiresAt,
                emailVerificationOtpAttempts: 0,
                emailVerificationOtpLastSentAt: now,
            },
        }
    );

    if (result.matchedCount === 0) {
        throw new AppError(
            "Please wait before requesting another OTP",
            429
        );
    }

    try {
        await sendEmail({
            to: user.email,
            subject: "Verify your CollabMarketplace email",
            htmlContent: `
        <h2>Email Verification</h2>
        <p>Your verification code is:</p>
        <h1>${otp}</h1>
        <p>This code expires in 10 minutes.</p>
        <p>If you did not request this code, ignore this email.</p>
      `,
            textContent: `Your CollabMarketplace verification code is ${otp}. It expires in 10 minutes.`,
        });
    } catch (error) {
        // Invalidate the OTP if email delivery fails.
        await User.updateOne(
            { _id: userId, emailVerificationOtpHash: otpHash },
            {
                $unset: {
                    emailVerificationOtpHash: 1,
                    emailVerificationOtpExpiresAt: 1,
                    emailVerificationOtpLastSentAt: 1,
                },
                $set: {
                    emailVerificationOtpAttempts: 0,
                },
            }
        );

        throw error;
    }
};

export default sendVerificationOtp;