import mongoose, { Schema, Document } from "mongoose";

export interface IStoredFileDoc extends Document {
  filename: string;
  contentType: string;
  data: Buffer;
}

const StoredFileSchema = new Schema<IStoredFileDoc>(
  {
    filename: { type: String, required: true },
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

export const StoredFile =
  mongoose.models.StoredFile || mongoose.model<IStoredFileDoc>("StoredFile", StoredFileSchema);

/**
 * Normalizes Node Buffer, Uint8Array, or MongoDB BSON Binary (from .lean()) into a Response-safe Uint8Array.
 */
export function toUint8Array(data: unknown): Uint8Array<ArrayBuffer> {
  if (Buffer.isBuffer(data) || data instanceof Uint8Array) {
    const copy = new Uint8Array(data.length);
    copy.set(data);
    return copy;
  }
  if (data && typeof data === "object" && "buffer" in data) {
    const inner = (data as { buffer: Uint8Array | ArrayBuffer }).buffer;
    if (inner instanceof Uint8Array) {
      const copy = new Uint8Array(inner.length);
      copy.set(inner);
      return copy;
    }
    return new Uint8Array(inner);
  }
  return new Uint8Array(0);
}
