
import Joi from "joi";

const campaignPlatforms = [
  "instagram",
  "youtube",
  "facebook",
  "linkedin",
  "other",
] as const;

const deliverableTypes = [
  "reel",
  "post",
  "story",
  "video",
  "short",
  "other",
] as const;

// Reusable field definitions
const titleSchema = Joi.string().trim().min(5).max(100);

const descriptionSchema = Joi.string().trim().min(20).max(5000);

const categorySchema = Joi.string().trim().min(2).max(100);

const nichesSchema = Joi.array()
  .items(Joi.string().trim().min(2).max(50))
  .min(1)
  .max(10)
  .unique();

const platformsSchema = Joi.array()
  .items(Joi.string().valid(...campaignPlatforms))
  .min(1)
  .unique();

const budgetSchema = Joi.object({
  min: Joi.number().min(0).required(),
  max: Joi.number().min(0).required(),
  currency: Joi.string().valid("INR").default("INR"),
}).custom((value, helpers) => {
  if (value.min > value.max) {
    return helpers.error("any.invalid");
  }

  return value;
}).messages({
  "any.invalid": "Minimum budget cannot exceed maximum budget.",
});

const deliverablesSchema = Joi.array()
  .items(
    Joi.object({
      type: Joi.string().valid(...deliverableTypes).required(),
      quantity: Joi.number().integer().min(1).required(),
      description: Joi.string().trim().max(500).allow(""),
    })
  )
  .min(1)
  .required();

const applicationDeadlineSchema = Joi.date().iso().greater("now");

const startDateSchema = Joi.date().iso();

const endDateSchema = Joi.date().iso();

// CREATE CAMPAIGN
export const createCampaignValidation = Joi.object({
  title: titleSchema.required(),
  description: descriptionSchema.required(),
  category: categorySchema.required(),
  niches: nichesSchema.required(),
  platforms: platformsSchema.required(),
  budget: budgetSchema.required(),
  deliverables: deliverablesSchema,
  applicationDeadline: applicationDeadlineSchema.required(),
  startDate: startDateSchema.required(),
  endDate: endDateSchema.required(),
})
  .custom((value, helpers) => {
    if (value.applicationDeadline > value.startDate) {
      return helpers.error("any.invalid", {
        message: "Application deadline must be on or before the campaign start date.",
      });
    }

    if (value.startDate >= value.endDate) {
      return helpers.error("any.invalid", {
        message: "Campaign end date must be after the start date.",
      });
    }

    return value;
  })
  .messages({
    "any.invalid": "{{#message}}",
  })
  .unknown(false);

// UPDATE CAMPAIGN
export const updateCampaignValidation = Joi.object({
  title: titleSchema,
  description: descriptionSchema,
  category: categorySchema,
  niches: nichesSchema,
  platforms: platformsSchema,
  budget: budgetSchema,
  deliverables: deliverablesSchema,
  applicationDeadline: Joi.date().iso(),
  startDate: startDateSchema,
  endDate: endDateSchema,
})
  .min(1)
  .unknown(false);
