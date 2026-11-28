const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema(
  {
    // Basic
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    logo: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    description: { type: String, trim: true },

    // Contact
    phone: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true },
    website: { type: String, trim: true },

    // Location
    address: { type: String, required: true, trim: true },
    locality: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    latitude: { type: Number },
    longitude: { type: Number },

    // Hospital Information
    hospitalType: {
      type: String,
      required: true,
      enum: ['CLINIC', 'POLYCLINIC', 'NURSING_HOME', 'GENERAL_HOSPITAL', 'MULTISPECIALITY', 'SUPERSPECIALITY'],
    },
    establishedYear: { type: Number },
    numberOfBeds: { type: Number },
    specialities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Speciality',
      },
    ],
    facilities: [{ type: String }],
    emergencyAvailable: { type: Boolean, default: false },
    is24x7: { type: Boolean, default: false },

    // Status
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes for public searching and filtering
hospitalSchema.index({ city: 1 });
hospitalSchema.index({ specialities: 1 });
hospitalSchema.index({ hospitalType: 1 });
hospitalSchema.index({ emergencyAvailable: 1 });
hospitalSchema.index({ is24x7: 1 });

// Text index for basic search
hospitalSchema.index({
  name: 'text',
  locality: 'text',
  city: 'text',
});

module.exports = mongoose.model('Hospital', hospitalSchema);
