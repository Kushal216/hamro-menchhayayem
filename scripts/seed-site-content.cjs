const { loadEnvConfig } = require('@next/env');
const mongoose = require('mongoose');
const seedData = require('../data/site-content.seed.json');

loadEnvConfig(process.cwd());

const collections = {
  home: 'site_home_content',
  about: 'site_about_content',
  municipality: 'site_municipality_content',
  contacts: 'site_contact_directory',
};

async function seedSiteContent() {
  if (!process.env.DB_URL) {
    throw new Error('DB_URL is required to seed site content.');
  }

  await mongoose.connect(process.env.DB_URL);

  for (const [key, collectionName] of Object.entries(collections)) {
    const now = new Date();
    const result = await mongoose.connection
      .collection(collectionName)
      .updateOne(
        { _id: key },
        {
          $setOnInsert: {
            _id: key,
            ...seedData[key],
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );

    console.log(
      `${key}: ${result.upsertedCount ? 'seeded' : 'already exists; unchanged'}`
    );
  }
}

seedSiteContent()
  .catch((error) => {
    console.error('Site content seeding failed:', error.name);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
