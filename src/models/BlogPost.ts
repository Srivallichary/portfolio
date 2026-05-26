import mongoose, { Schema, Document } from "mongoose";

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  published: boolean;
  readingTime: number;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: {
      type: String,
      enum: ["AI", "Philosophy", "Technology", "Astronomy", "Archaeology", "Creativity", "Life"],
      default: "Technology",
    },
    tags: [{ type: String }],
    coverImage: { type: String, default: "/images/blog-placeholder.jpg" },
    published: { type: Boolean, default: false },
    readingTime: { type: Number, default: 5 },
  },
  { timestamps: true }
);

export default mongoose.models.BlogPost ||
  mongoose.model<IBlogPost>("BlogPost", BlogPostSchema);
