
import Joi from "joi";

const socialAccountValidation = Joi.object({
    platform: Joi.string()
        .valid("instagram", "youtube", "tiktok", "facebook")
        .required(),

    username: Joi.string().trim().min(1).required(),

    profileUrl: Joi.string().uri().required(),

    followers: Joi.number().integer().min(0).default(0),
});

export const CreatorProfileValidation = Joi.object({
    bio: Joi.string().trim().max(500).allow("").optional(),

    profileImage: Joi.string().uri().allow("").optional(),

    location: Joi.object({
        city: Joi.string().trim().optional(),
        country: Joi.string().trim().optional(),
    }).optional(),

    niches: Joi.array()
        .items(Joi.string().trim().min(1))
        .max(10)
        .default([]),

    socialAccounts: Joi.array()
        .items(socialAccountValidation)
        .max(10)
        .default([]),

    portfolio: Joi.array()
        .items(Joi.string().uri())
        .max(20)
        .default([]),
});


export const BrandProfileValidation = Joi.object({
    companyName: Joi.string().trim().min(2).max(100).required(),

    logo: Joi.string().uri().optional(),

    website: Joi.string().uri().optional(),

    industry: Joi.string().trim().min(2).required(),

    description: Joi.string().trim().max(500).required(),

    location: Joi.object({
        city: Joi.string().trim().optional(),
        country: Joi.string().trim().optional(),
    }).optional(),
});

export const updateCreatorProfileValidation = Joi.object({
    bio: Joi.string().trim().max(500).allow("").optional(),

    profileImage: Joi.string().trim().uri().allow("").optional(),

    location: Joi.object({
        city: Joi.string().trim().optional(),
        country: Joi.string().trim().optional(),
    }).optional(),

    niches: Joi.array()
        .items(Joi.string().trim().min(1))
        .max(10)
        .optional(),

    socialAccounts: Joi.array()
        .items(socialAccountValidation)
        .max(10)
        .optional(),

    portfolio: Joi.array()
        .items(Joi.string().uri())
        .max(20)
        .optional(),
}).min(1);

export const updateBrandProfileValidation = Joi.object({
    companyName: Joi.string().trim().min(2).max(100).optional(),

    logo: Joi.string().trim().uri().allow("").optional(),

    website: Joi.string().uri().allow("").optional(),

    industry: Joi.string().trim().min(2).optional(),

    description: Joi.string().trim().max(500).optional(),

    location: Joi.object({
        city: Joi.string().trim().optional(),
        country: Joi.string().trim().optional(),
    }).optional(),
}
).min(1);