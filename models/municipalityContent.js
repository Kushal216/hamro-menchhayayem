import mongoose from 'mongoose';
import { connectMongoDB } from '../lib/db.js';

const municipalityContentSchema = new mongoose.Schema(
  {
    _id: { type: String, default: 'municipality' },
    pageDescription: { type: String, required: true, trim: true },
    introduction: { type: String, required: true },
    wardIntroduction: { type: String, required: true, trim: true },
    wardDetails: { type: String, required: true },
    municipalitySummary: { type: String, required: true },
  },
  { timestamps: true, collection: 'site_municipality_content' }
);

await connectMongoDB();

export default mongoose.models.MunicipalityContent ||
  mongoose.model('MunicipalityContent', municipalityContentSchema);
