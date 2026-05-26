import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: string;
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    longDescription: { type: String, default: "" },
    tags: [{ type: String }],
    category: {
      type: String,
      enum: ["AI", "Web", "Design", "Research", "Creative"],
      default: "Web",
    },
    image: { type: String, default: "/images/project-placeholder.jpg" },
    githubUrl: { type: String },
    demoUrl: { type: String },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Project ||
  mongoose.model<IProject>("Project", ProjectSchema);
