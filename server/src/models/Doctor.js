const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    // Optional for now, architecture supports future hospital association
  },
  address: { type: String, required: true },
  locality: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },
});

const availabilitySchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
    enum: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  },
  startTime: { type: String, required: true }, // e.g. "09:00 AM"
  endTime: { type: String, required: true },   // e.g. "05:00 PM"
});

const doctorSchema = new mongoose.Schema(
  {
    // Basic
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    profileImage: { type: String, default: '' },
    gender: {
      type: String,
      required: true,
      enum: ['MALE', 'FEMALE', 'OTHER'],
    },

    // Professional
    specialities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Speciality',
        required: true,
      },
    ],
    qualifications: [{ type: String, required: true }],
    experience: { type: Number, required: true }, // In years
    registrationNumber: {
      type: String,
      sparse: true,
      unique: true,
      trim: true,
    },
    registrationCouncil: { type: String },
    languages: [{ type: String }],
    about: { type: String },

    // Consultation
    consultationFee: { type: Number, required: true },
    consultationType: {
      type: String,
      required: true,
      enum: ['ONLINE', 'IN_PERSON', 'BOTH'],
      default: 'IN_PERSON',
    },

    // Embedded arrays
    locations: [locationSchema],
    availability: [availabilitySchema],

    // Status
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes for public searching and filtering
doctorSchema.index({ 'locations.city': 1 });
doctorSchema.index({ specialities: 1 });
doctorSchema.index({ gender: 1 });
doctorSchema.index({ experience: 1 });
doctorSchema.index({ consultationFee: 1 });

// Text index for basic search
doctorSchema.index({
  firstName: 'text',
  lastName: 'text',
  'locations.locality': 'text',
  'locations.city': 'text'
});

module.exports = mongoose.model('Doctor', doctorSchema);
