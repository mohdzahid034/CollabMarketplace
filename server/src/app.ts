import express from "express";
import AppError from "./utils/AppError.js";
import errorHandler from "./middleware/errorHandler.js";
import catchAsync from "./utils/catchAsync.js";
import validate from "./middleware/validate.js";
import testValidation from "./validations/testValidation.js";
import ApiResponse from "./utils/ApiResponse.js";
import { pinoHttp } from "pino-http";
import { randomUUID } from "node:crypto";
import logger from "./config/logger.js";
import helmet from "helmet";
import cors from "cors";
import env from "./config/env.js";
import apiLimiter from "./middleware/rateLimiter.js";
import {registerValidation, loginValidation} from "./validations/validations.js";
import { signUpController, loginController } from "./controllers/authController.js";
import authMiddleware from "./middleware/authMiddleware.js";
import sendEmail from "./services/emailService.js";
import { verifyOtpHash } from "./utils/otp.js";
import authRoutes from "./routes/authRoutes.js";
import { sendResetLinkController, validatePasswordController } from "./controllers/resetPassword.js";

const app = express();

// Request logging and tracking
app.use(
  pinoHttp({
    logger,
    genReqId: () => String(randomUUID()),
    customProps: (req) => ({
      requestId: req.id
    }),

    customAttributeKeys: {
      reqId: "requestId"
    },

    customSuccessMessage: () => "Request completed",

    customErrorMessage: () => "Request failed",

    customLogLevel: (req, res, err) => {
      if (res.statusCode >= 500 || err) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    }
  })
);
app.use((req, res, next) => {
  res.setHeader("X-Request-Id", String(req.id));
  next();
});
// Security headers
app.disable("x-powered-by");
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Rate limiting
app.use("/api", apiLimiter);

// Request body parsing
app.use(express.json());

// Health-check route
app.get("/api/health", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "CollabMarketplace API is running"
  });
});
app.get("/api/test-email", async (req, res, next) => {
  try {
    await sendEmail({
      to: "zahidirshad010@gmail.com",
      subject: "CollabMarketplace Email Test",
      htmlContent: "<h1>Email service working!</h1><p>Brevo integration successful.</p>",
      textContent: "Email service working! Brevo integration successful.",
    });

    res.status(200).json({
      success: true,
      message: "Test email sent successfully",
    });
  } catch (error) {
    next(error);
  }
});
app.post("/api/signUp", validate(registerValidation), signUpController)
app.post("/api/login", validate(loginValidation), loginController)
app.post("/api/password-reset-request", sendResetLinkController);
app.post("/api/reset-password", validatePasswordController)
app.use("/api/auth", authRoutes);

app.use(errorHandler);
export default app;
