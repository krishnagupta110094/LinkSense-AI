import { Schema, models, model, Document } from "mongoose";

// Typescript Interface for Link
export interface ILink extends Document {
  url: string;
  title: string;
  description?: string;
  image?: string; // Thumbnail/Post Image
  source: "TWITTER" | "YOUTUBE" | "INSTAGRAM" | "LINKEDIN" | "OTHER";

  // AI Generated Content
  aiSummary?: string;
  aiCategory?: string; // e.g., Tech, Finance, Motivation
  aiTags?: string[]; // AI keywords
  rawContent?: string; // Scraped text for AI analysis

  userId: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const LinkSchema = new Schema<ILink>(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    source: {
      type: String,
      enum: ["TWITTER", "YOUTUBE", "INSTAGRAM", "LINKEDIN", "OTHER"],
      default: "OTHER",
    },

    // AI Fields
    aiSummary: {
      type: String,
    },
    aiCategory: {
      type: String,
      default: "Uncategorized",
    },
    aiTags: {
      type: [String],
      default: [],
    },
    rawContent: {
      type: String,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "UserModel", // Tera user model ka naam
      required: true,
    },
  },
  {
    timestamps: true, // Isse createdAt aur updatedAt automatically handle ho jayenge
  },
);

const LinkModel = models.LinkModel || model<ILink>("LinkModel", LinkSchema);

export default LinkModel;
