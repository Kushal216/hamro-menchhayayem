import mongoose from 'mongoose';
import { connectMongoDB } from '../lib/db.js';

const creatorSchema = new mongoose.Schema(
  {
    image: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    website: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    email: { type: String, default: '', trim: true },
    linkedin: { type: String, default: '', trim: true },
    instagram: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const aboutContentSchema = new mongoose.Schema(
  {
    _id: { type: String, default: 'about' },
    subtitle: { type: String, required: true, trim: true },
    introduction: { type: String, required: true },
    creators: { type: [creatorSchema], required: true, default: [] },
  },
  { timestamps: true, collection: 'site_about_content' }
);

await connectMongoDB();

export default mongoose.models.AboutContent ||
  mongoose.model('AboutContent', aboutContentSchema);
