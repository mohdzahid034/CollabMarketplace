
import mongoose, { Schema, type Document } from "mongoose";

type SocialPlatform =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "facebook";

interface ISocialAccount {
  platform: SocialPlatform;
  username: string;
  profileUrl: string;
  followers: number;
}

export interface ICreatorProfile extends Document {
  user: mongoose.Types.ObjectId;
  bio?: string;
  profileImage?: string;
  location?: {
    city?: string;
    country?: string;
  };
  niches: string[];
  socialAccounts: ISocialAccount[];
  portfolio: string[];
  isProfileComplete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const socialAccountSchema = new Schema<ISocialAccount>(
  {
    platform: {
      type: String,
      required: true,
      enum: ["instagram", "youtube", "tiktok", "facebook"],
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    profileUrl: {
      type: String,
      required: true,
      trim: true,
    },
    followers: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  { _id: false }
);

const creatorProfileSchema = new Schema<ICreatorProfile>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    profileImage: {
      type: String,
      trim: true,
    },
    location: {
      city: { type: String, trim: true },
      country: { type: String, trim: true },
    },
    niches: {
      type: [String],
      default: [],
    },
    socialAccounts: {
      type: [socialAccountSchema],
      default: [],
    },
    portfolio: {
      type: [String],
      default: [],
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const CreatorProfile = mongoose.model<ICreatorProfile>(
  "CreatorProfile",
  creatorProfileSchema
);

export default CreatorProfile;
