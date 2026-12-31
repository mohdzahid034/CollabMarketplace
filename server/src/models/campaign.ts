
import mongoose, { Document, Schema, Types } from "mongoose";

export type CampaignStatus =
  | "draft"
  | "open"
  | "paused"
  | "closed"
  | "cancelled";

export type CampaignPlatform =
  | "instagram"
  | "youtube"
  | "facebook"
  | "linkedin"
  | "other";

export type DeliverableType =
  | "reel"
  | "post"
  | "story"
  | "video"
  | "short"
  | "other";

export interface ICampaignDeliverable {
  type: DeliverableType;
  quantity: number;
  description?: string;
}

export interface ICampaign extends Document {
  brand: Types.ObjectId;
  title: string;
  description: string;
  category: string;
  niches: string[];
  platforms: CampaignPlatform[];

  budget: {
    min: number;
    max: number;
    currency: "INR";
  };

  deliverables: ICampaignDeliverable[];

  applicationDeadline: Date;
  startDate: Date;
  endDate: Date;

  status: CampaignStatus;

  createdAt: Date;
  updatedAt: Date;
}

const deliverableSchema = new Schema<ICampaignDeliverable>(
  {
    type: {
      type: String,
      enum: ["reel", "post", "story", "video", "short", "other"],
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { _id: false }
);

const campaignSchema = new Schema<ICampaign>(
  {
    brand: {
      type: Schema.Types.ObjectId,
      ref: "BrandProfile",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 5000,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    niches: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) =>
          value.length > 0 && value.length <= 10,
        message: "Select between 1 and 10 niches.",
      },
    },

    platforms: {
      type: [String],
      enum: ["instagram", "youtube", "facebook", "linkedin", "other"],
      required: true,
      validate: {
        validator: (value: string[]) =>
          value.length > 0 && new Set(value).size === value.length,
        message: "Select at least one unique platform.",
      },
    },

    budget: {
      min: {
        type: Number,
        required: true,
        min: 0,
      },
      max: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        enum: ["INR"],
        default: "INR",
      },
    },

    deliverables: {
      type: [deliverableSchema],
      required: true,
      validate: {
        validator: (value: ICampaignDeliverable[]) =>
          value.length > 0,
        message: "At least one deliverable is required.",
      },
    },

    applicationDeadline: {
      type: Date,
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["draft", "open", "paused", "closed", "cancelled"],
      default: "draft",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Common discovery query optimization
campaignSchema.index({ status: 1, applicationDeadline: 1 });
campaignSchema.index({ brand: 1, createdAt: -1 });

const Campaign = mongoose.model<ICampaign>(
  "Campaign",
  campaignSchema
);

export default Campaign;
