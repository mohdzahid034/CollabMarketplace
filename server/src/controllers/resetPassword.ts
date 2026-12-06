import crypto from "node:crypto";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import catchAsync from "../utils/catchAsync.js";
import User from "../models/user.js";
import AppError from "../utils/AppError.js";
import sendEmail from "../services/emailService.js";
import env from "../config/env.js";

const MAX_RESET_ATTEMPTS = 5;
const RESET_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

const sendResetLink = async (email: string): Promise<void> => {
  if (!email) {
    throw new AppError("Please provide email address", 400);
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    "+resetPasswordAttempts +resetPasswordWindowStart"
  );
  if (!user) {
    throw new AppError("Provide your email address", 400);
  }

  const now = new Date();
  const windowStart = user.resetPasswordWindowStart;
  const isWindowExpired =
    !windowStart || now.getTime() - windowStart.getTime() >= RESET_WINDOW_MS;

  // Reset counter if no window exists or 24 hours have passed
  if (isWindowExpired) {
    user.resetPasswordWindowStart = now;
    user.resetPasswordAttempts = 0;
  }

  const currentAttempts = user.resetPasswordAttempts ?? 0;

  if (currentAttempts >= MAX_RESET_ATTEMPTS) {
    throw new AppError(
      "Maximum password reset requests (5) reached. Please try again after 24 hours.",
      429
    );
  }

  // Generate a secure token and save its hash with a 10-minute expiry
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
  user.resetPasswordAttempts = currentAttempts + 1;
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${env.CLIENT_URL}/reset-password?token=${rawToken}`;

  try {
    await sendEmail({
      to: user.email,
      subject: "Password Reset Link",
      htmlContent: `
        <h2>Reset Password</h2>
        <p>Click the link below to reset your password:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>This link expires in 10 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
      textContent: `Your CollabMarketplace password reset link is ${resetUrl}. It expires in 10 minutes.`,
    });
  } catch (error) {
    // Roll back token fields and attempt count if email delivery fails
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    user.resetPasswordAttempts = currentAttempts;
    await user.save({ validateBeforeSave: false });

    throw new AppError("Failed to send password reset link", 500);
  }
};


const validateResetPassword = async (
  newPassword: string,
  token: string
): Promise<void> => {
  if (!token) {
    throw new AppError("Reset token is missing", 400);
  }

  if (!newPassword || newPassword.trim().length < 8) {
    throw new AppError("Password must be at least 8 characters long", 400);
  }

  // Hash the incoming raw token to match what is saved in MongoDB
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  // Find user with matching hashed token that has not expired yet
  const hashedPassword = await bcrypt.hash(newPassword, 12);

  const user = await User.findOneAndUpdate(
    {
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    },
    {
      $set: { password: hashedPassword },
      $unset: {
        resetPasswordToken: 1,
        resetPasswordExpires: 1,
      },
    },
    { new: true }
  );

  if (!user) {
    throw new AppError("Reset link is invalid or has expired", 400);
  }
  // Send confirmation email without failing the request if email delivery hiccups
  try {
    await sendEmail({
      to: user.email,
      subject: "Password Reset Successfully",
      htmlContent: `
        <h2>Password Reset Successfully</h2>
        <p>Your CollabMarketplace password has been updated.</p>
        <p>If you did not make this change, contact support immediately.</p>
      `,
      textContent: "Your CollabMarketplace password was reset successfully.",
    });
  } catch (error) {
    console.error("Failed to send password reset confirmation email:", error);
  }
};

export const sendResetLinkController = catchAsync(
  async (req: Request, res: Response) => {
    const { email } = req.body;

    await sendResetLink(email);

    res.status(200).json({
      success: true,
      message: "If an account exists with this email, a reset link will be sent.",
    });
  }
);

export const validatePasswordController = catchAsync(
  async (req: Request, res: Response) => {
    const { newPassword, token } = req.body;
    if (!newPassword) {
      throw new AppError("Enter your new Password", 400)
    }
    await validateResetPassword(newPassword, token);

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  }
);
