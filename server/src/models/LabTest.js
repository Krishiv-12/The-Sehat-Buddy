const mongoose = require('mongoose');

const labTestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, trim: true },
    description: { type: String, trim: true },
    category: { type: String, required: true, trim: true },
    sampleType: { type: String, trim: true },
    preparationInstructions: { type: String, trim: true },
    reportTime: { type: String, trim: true }, // e.g., "24 hours", "Same Day"
    price: { type: Number, required: true, min: 0 },
    discountedPrice: { 
      type: Number, 
      min: 0,
      validate: {
        validator: function(v) {
          return v <= this.price;
        },
        message: 'Discounted price cannot be greater than the original price.'
      }
    },
    parametersCovered: [{ type: String, trim: true }],
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Speciality',
    },
    isPopular: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes
labTestSchema.index({ category: 1 });
labTestSchema.index({ speciality: 1 });
labTestSchema.index({ price: 1 });
labTestSchema.index({ isPopular: 1 });
labTestSchema.index({ isActive: 1 });

// Text Index for Search
labTestSchema.index({
  name: 'text',
  category: 'text'
});

module.exports = mongoose.model('LabTest', labTestSchema);
