import mongoose from 'mongoose';
import { connectMongoDB } from '@/lib/db.js';

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      default: '',
    },
    coverImage: {
      type: String,
      default: '',
    },
    gallery: {
      type: [String],
      default: [],
    },
    sourceUrl: {
      type: String,
      default: '',
      trim: true,
    },
    facebookPostId: {
      type: String,
      trim: true,
      index: true,
      unique: true,
      sparse: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Notice ||
  (await connectMongoDB(), mongoose.model('Notice', noticeSchema));
