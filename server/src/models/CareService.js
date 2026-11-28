const mongoose = require('mongoose');

const careServiceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true, trim: true, maxlength: 300 },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    serviceType: { type: String, required: true, trim: true },
    featuredImage: { type: String, trim: true },
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Speciality',
    },
    availableLocations: [
      {
        city: { type: String, required: true, trim: true },
        state: { type: String, required: true, trim: true },
      }
    ],
    estimatedStartingPrice: { type: Number, min: 0 },
    duration: { type: String, trim: true },
    isPopular: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes
careServiceSchema.index({ category: 1 });
careServiceSchema.index({ serviceType: 1 });
careServiceSchema.index({ speciality: 1 });
careServiceSchema.index({ 'availableLocations.city': 1 });
careServiceSchema.index({ estimatedStartingPrice: 1 });
careServiceSchema.index({ isPopular: 1 });
careServiceSchema.index({ isFeatured: 1 });
careServiceSchema.index({ isActive: 1 });

// Text Index for Search
careServiceSchema.index({
  name: 'text',
  shortDescription: 'text',
  category: 'text',
  serviceType: 'text'
});

module.exports = mongoose.model('CareService', careServiceSchema);
