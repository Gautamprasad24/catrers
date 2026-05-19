require('dotenv').config({ quiet: true });

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Caterer = require('../middleware/catererModel');

const DATA_FILE = path.join(__dirname, '../data/caterers.json');

async function importCaterers() {
  await connectDB();

  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  const caterers = JSON.parse(raw);

  for (const caterer of caterers) {
    await Caterer.updateOne(
      { id: caterer.id },
      {
        $set: {
          id: caterer.id,
          name: caterer.name,
          location: caterer.location,
          pricePerPlate: caterer.pricePerPlate,
          cuisines: caterer.cuisines,
          rating: caterer.rating,
          createdAt: caterer.createdAt ? new Date(caterer.createdAt) : undefined,
        },
      },
      { upsert: true }
    );
  }

  console.log(`Imported ${caterers.length} caterers into MongoDB`);
  await mongoose.disconnect();
}

importCaterers().catch(async (err) => {
  console.error('Import failed:', err.message);
  await mongoose.disconnect();
  process.exit(1);
});
