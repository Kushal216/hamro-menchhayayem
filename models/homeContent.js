import mongoose from 'mongoose';
import { connectMongoDB } from '../lib/db.js';

const heroSlideSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    order: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: 'Order must be an integer.',
      },
    },
    link: {
      type: String,
      default: null,
      validate: {
        validator(value) {
          if (!value) return true;
          try {
            const baseUrl = new URL('https://hamro-menchhayayem.invalid');
            const url = new URL(value, baseUrl);
            return (
              (url.protocol === 'http:' || url.protocol === 'https:') &&
              (/^https?:\/\//i.test(value) || url.origin === baseUrl.origin)
            );
          } catch {
            return false;
          }
        },
        message: 'Link must be a site-relative path or an HTTP(S) URL.',
      },
    },
  },
  { _id: false }
);

const featureSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    href: {
      type: String,
      required: true,
      match: /^\/(?!\/)/,
    },
    icon: {
      type: String,
      required: true,
      enum: ['culture', 'place', 'article'],
    },
    image: { type: String, required: true, trim: true },
    iconImage: { type: String, default: null, trim: true },
  },
  { _id: false }
);

const homeContentSchema = new mongoose.Schema(
  {
    _id: { type: String, default: 'home' },
    heroSlides: {
      type: [heroSlideSchema],
      required: true,
      default: [],
      validate: {
        validator: (slides) => slides.length > 0,
        message: 'Homepage requires at least one hero slide.',
      },
    },
    features: { type: [featureSchema], required: true, default: [] },
  },
  { timestamps: true, collection: 'site_home_content' }
);

await connectMongoDB();

export default mongoose.models.HomeContent ||
  mongoose.model('HomeContent', homeContentSchema);
