import mongoose from 'mongoose';
import { connectMongoDB } from '../lib/db.js';

const contactEntrySchema = new mongoose.Schema(
  {
    institute: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    contactNo: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const contactGroupSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    entries: { type: [contactEntrySchema], required: true, default: [] },
  },
  { _id: false }
);

const contactDirectorySchema = new mongoose.Schema(
  {
    _id: { type: String, default: 'contacts' },
    groups: { type: [contactGroupSchema], required: true, default: [] },
  },
  { timestamps: true, collection: 'site_contact_directory' }
);

await connectMongoDB();

export default mongoose.models.ContactDirectory ||
  mongoose.model('ContactDirectory', contactDirectorySchema);
