import Joi from "joi";

export const registerValidation = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    email: Joi.string()
        .trim()
        .lowercase()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(64)
        .required(),

    role: Joi.string()
        .valid("influencer", "brand")
        .required()
});

export const loginValidation = Joi.object({
    email: Joi.string()
        .trim()
        .lowercase()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(64)
        .required(),
})

export const verifyEmailOtpValidation = Joi.object({
  otp: Joi.string()
    .pattern(/^\d{6}$/)
    .required(),
});