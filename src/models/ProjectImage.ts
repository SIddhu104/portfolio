import mongoose, { Schema, Document } from "mongoose";

interface IProjectImageDoc extends Document {
  contentType: string;
  data: Buffer;
}

const ProjectImageSchema = new Schema<IProjectImageDoc>(
  {
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

export const ProjectImage =
  mongoose.models.ProjectImage || mongoose.model<IProjectImageDoc>("ProjectImage", ProjectImageSchema);
