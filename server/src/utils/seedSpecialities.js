require('dotenv').config();
const mongoose = require('mongoose');
const Speciality = require('../models/Speciality');
const connectDB = require('../config/db');
const slugify = require('../utils/slugify');

const initialSpecialities = [
  { name: 'Cardiologist', description: 'Heart & cardiovascular system specialist' },
  { name: 'Dermatologist', description: 'Skin, hair, and nail specialist' },
  { name: 'General Physician', description: 'General medical practitioner for primary care' },
  { name: 'Pediatrician', description: 'Child healthcare and infant specialist' },
  { name: 'Orthopedic', description: 'Bone, joint, and spine specialist' },
  { name: 'Gynecologist', description: 'Women healthcare and pregnancy specialist' },
  { name: 'Neurologist', description: 'Brain, nerves, and nervous system specialist' },
  { name: 'Psychiatrist', description: 'Mental health and behavioral specialist' },
  { name: 'Dentist', description: 'Oral health, teeth, and dental care specialist' },
  { name: 'ENT Specialist', description: 'Ear, nose, and throat specialist' },
  { name: 'Ophthalmologist', description: 'Eye and vision care specialist' },
  { name: 'Gastroenterologist', description: 'Digestive system, stomach, and liver specialist' },
  { name: 'Pulmonologist', description: 'Lungs and respiratory system specialist' },
  { name: 'Nephrologist', description: 'Kidney care and renal specialist' },
  { name: 'Endocrinologist', description: 'Hormones, diabetes, and thyroid specialist' },
  { name: 'Oncologist', description: 'Cancer care and oncology specialist' },
  { name: 'Urologist', description: 'Urinary system and male reproductive health' },
  { name: 'Radiologist', description: 'Medical imaging and diagnostic radiology' },
  { name: 'General Surgeon', description: 'Surgical care and procedures' },
  { name: 'Physiotherapist', description: 'Physical therapy and rehabilitation specialist' },
];

const seedSpecialities = async () => {
  try {
    await connectDB();
    console.log('Connected to DB for seeding specialities...');

    let createdCount = 0;
    for (const spec of initialSpecialities) {
      const slug = slugify(spec.name);
      const existing = await Speciality.findOne({ $or: [{ name: spec.name }, { slug }] });
      if (!existing) {
        await Speciality.create({
          name: spec.name,
          slug,
          description: spec.description,
          isActive: true,
        });
        createdCount++;
        console.log(`Created speciality: ${spec.name}`);
      }
    }

    console.log(`Seeding complete. Added ${createdCount} new specialities.`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding specialities:', error);
    process.exit(1);
  }
};

seedSpecialities();
