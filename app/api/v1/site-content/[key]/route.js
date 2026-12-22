import { NextResponse } from 'next/server';
import AboutContent from '@/models/aboutContent.js';
import ContactDirectory from '@/models/contactDirectory.js';
import HomeContent from '@/models/homeContent.js';
import MunicipalityContent from '@/models/municipalityContent.js';
import { isAdmin } from '@/lib/middlewares/validateAuth';
import { cleanupRemovedCloudinaryImages } from '@/lib/cloudinary.js';

const contentModels = {
  home: HomeContent,
  about: AboutContent,
  municipality: MunicipalityContent,
  contacts: ContactDirectory,
};

function getModel(key) {
  return Object.hasOwn(contentModels, key) ? contentModels[key] : null;
}

function sortHeroSlides(content) {
  if (content._id !== 'home' || !Array.isArray(content.heroSlides)) {
    return content;
  }

  const heroSlides = content.heroSlides
    .map((slide, index) => ({
      ...slide,
      order: Number.isInteger(slide.order) ? slide.order : index,
    }))
    .sort((first, second) => first.order - second.order)
    .map((slide, order) => ({ ...slide, order }));

  return { ...content, heroSlides };
}

function getEditableBody(body, key) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be an object.' };
  }

  if (body._id && body._id !== key) {
    return { error: 'The content identifier cannot be changed.' };
  }

  const { _id, __v, createdAt, updatedAt, ...content } = body;
  if (Object.keys(content).length === 0) {
    return { error: 'Request body contains no editable fields.' };
  }
  return { content };
}

function handleWriteError(error) {
  const isValidationError =
    error.name === 'ValidationError' ||
    error.name === 'StrictModeError' ||
    error.name === 'CastError';
  console.error('Site content write failed:', error.name);
  return NextResponse.json(
    { error: isValidationError ? error.message : 'Failed to save site content.' },
    { status: isValidationError ? 400 : 500 }
  );
}

export async function GET(_request, { params }) {
  const { key } = await params;
  const Model = getModel(key);
  if (!Model) {
    return NextResponse.json({ error: 'Unknown site content key.' }, { status: 404 });
  }

  try {
    const content = await Model.findById(key).select('-__v').lean();
    if (!content) {
      return NextResponse.json({ error: 'Site content not found.' }, { status: 404 });
    }
    return NextResponse.json({ data: sortHeroSlides(content) });
  } catch (error) {
    console.error('Site content fetch failed:', error.name);
    return NextResponse.json(
      { error: 'Failed to fetch site content.' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Admin access is required.' }, { status: 401 });
  }

  const { key } = await params;
  const Model = getModel(key);
  if (!Model) {
    return NextResponse.json({ error: 'Unknown site content key.' }, { status: 404 });
  }

  try {
    const body = await request.json();
    const result = getEditableBody(body, key);
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const previousContent = await Model.findById(key).lean();
    const content = await Model.findOneAndReplace(
      { _id: key },
      { ...result.content, _id: key },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
        strict: 'throw',
      }
    ).select('-__v');
    const cleanupWarning = await cleanupRemovedCloudinaryImages(
      previousContent,
      content
    );

    return NextResponse.json({
      data: content,
      ...(cleanupWarning ? { cleanupWarning } : {}),
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
    }
    return handleWriteError(error);
  }
}

export async function PATCH(request, { params }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Admin access is required.' }, { status: 401 });
  }

  const { key } = await params;
  const Model = getModel(key);
  if (!Model) {
    return NextResponse.json({ error: 'Unknown site content key.' }, { status: 404 });
  }

  try {
    const body = await request.json();
    const result = getEditableBody(body, key);
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const previousContent = await Model.findById(key).lean();
    const content = await Model.findByIdAndUpdate(
      key,
      { $set: result.content },
      { new: true, runValidators: true, strict: 'throw' }
    ).select('-__v');

    if (!content) {
      return NextResponse.json({ error: 'Site content not found.' }, { status: 404 });
    }
    const cleanupWarning = await cleanupRemovedCloudinaryImages(
      previousContent,
      content
    );
    return NextResponse.json({
      data: content,
      ...(cleanupWarning ? { cleanupWarning } : {}),
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
    }
    return handleWriteError(error);
  }
}
