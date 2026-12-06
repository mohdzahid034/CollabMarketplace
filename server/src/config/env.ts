
import Joi from "joi";


const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid("development", "production", "test")
    .default("development"),

  PORT: Joi.number()
    .port()
    .default(5000),

  MONGODB_URI: Joi.string()
    .required(),
  CLIENT_URL: Joi.string()
    .uri()
    .required(),
  JWT_SECRET: Joi.string()
    .min(32)
    .required(),
  BREVO_API_KEY: Joi.string()
    .required(),
  BREVO_SENDER_EMAIL: Joi.string()
    .email()
    .required(),
  BREVO_SENDER_NAME: Joi.string()
    .required(),
  OTP_SECRET: Joi.string()
  .min(32)
  .required(),
}).unknown();

const { error, value } = envSchema.validate(process.env, {
  abortEarly: false,
  convert: true
});

if (error) {
  throw new Error(
    `Environment validation failed: ${error.message}`
  );
}

const env = {
  NODE_ENV: value.NODE_ENV as string,
  PORT: value.PORT as number,
  MONGODB_URI: value.MONGODB_URI as string,
  CLIENT_URL: value.CLIENT_URL as string,
  JWT_SECRET: value.JWT_SECRET as string,
  BREVO_API_KEY: process.env.BREVO_API_KEY,
  BREVO_SENDER_EMAIL: process.env.BREVO_SENDER_EMAIL,
  BREVO_SENDER_NAME: process.env.BREVO_SENDER_NAME,
  OTP_SECRET: process.env.OTP_SECRET as string,
};

export default env;