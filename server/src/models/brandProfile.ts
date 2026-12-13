
import mongoose, { Schema, type Document } from "mongoose";

export interface IBrandProfile extends Document {
  user: mongoose.Types.ObjectId;
  companyName: string;
  logo?: string;
  website?: string;
  industry: string;
  description: string;
  location?: {
    city?: string;
    country?: string;
  };
  isProfileComplete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const brandProfileSchema = new Schema<IBrandProfile>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      trim: true,
      minlength: 2,
      maxlength: 100,
      required: true,
    },
    logo: {
      type: String,
      trim: true,
    },
    website: {
      type: String,
      trim: true,
    },
    industry: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      required: true,
    },
    location: {
      city: { type: String, trim: true },
      country: { type: String, trim: true },
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const BrandProfile = mongoose.model<IBrandProfile>(
  "BrandProfile",
  brandProfileSchema
);

export default BrandProfile;
