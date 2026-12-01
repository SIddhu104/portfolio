import mongoose, { Schema } from "mongoose";
const m = mongoose.models;
export const Site = m.Site || mongoose.model("Site", new Schema({ key: { type: String, unique: true }, data: Schema.Types.Mixed }));
export const Asset = m.Asset || mongoose.model("Asset", new Schema({ name: String, mime: String, data: Buffer }, { timestamps: true }));
export const Message = m.Message || mongoose.model("Message", new Schema({ name: String, email: String, subject: String, message: String, ip: String }, { timestamps: true }));
export const Admin = m.Admin || mongoose.model("Admin", new Schema({ ownerKey: { type: String, unique: true, sparse: true }, email: { type: String, unique: true, lowercase: true, trim: true }, passwordHash: String }, { timestamps: true }));
