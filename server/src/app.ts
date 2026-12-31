import express from "express";
import errorHandler from "./middleware/errorHandler.js";
import validate from "./middleware/validate.js";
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
import {authRoutes} from "./routes/authRoutes.js";
import { sendResetLinkController, validatePasswordController } from "./controllers/resetPassword.js";
import { brandProfileRoutes, campaignRoutes } from "./routes/brandRoutes.js";
import { creatorProfileRoutes } from "./routes/creatorRoutes.js";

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

app.post("/api/signUp", validate(registerValidation), signUpController)
app.post("/api/login", validate(loginValidation), loginController)
app.post("/api/password-reset-request", sendResetLinkController);
app.post("/api/reset-password", validatePasswordController)

app.use("/api/auth", authRoutes);

app.use("/api/brand", brandProfileRoutes)
app.use("/api/brand", campaignRoutes)

app.use("/api/creator", creatorProfileRoutes)

app.use(errorHandler);
export default app;
