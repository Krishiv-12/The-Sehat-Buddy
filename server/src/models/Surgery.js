const mongoose = require('mongoose');

const surgerySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, trim: true, maxlength: 300 },
    description: { type: String, trim: true },
    category: { type: String, required: true, trim: true },
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Speciality',
    },
    commonIndications: [{ type: String, trim: true }],
    procedureOverview: { type: String, trim: true },
    preparationInstructions: { type: String, trim: true },
    recoveryInformation: { type: String, trim: true },
    risksAndConsiderations: { type: String, trim: true },
    estimatedDuration: { type: String, trim: true },
    estimatedCostMin: { type: Number, min: 0 },
    estimatedCostMax: { 
      type: Number, 
      min: 0,
      validate: {
        validator: function(v) {
          // If estimatedCostMin is not set or undefined, we don't fail this specific check.
          // The Zod validator will enforce stricter cross-field checks on input.
          if (this.estimatedCostMin !== undefined && this.estimatedCostMin !== null && v !== undefined && v !== null) {
            return v >= this.estimatedCostMin;
          }
          return true;
        },
        message: 'estimatedCostMax cannot be less than estimatedCostMin.'
      }
    },
    isPopular: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes for robust querying
surgerySchema.index({ category: 1 });
surgerySchema.index({ speciality: 1 });
surgerySchema.index({ estimatedCostMin: 1 });
surgerySchema.index({ estimatedCostMax: 1 });
surgerySchema.index({ isPopular: 1 });
surgerySchema.index({ isActive: 1 });

// Text Index for Search
surgerySchema.index({
  name: 'text',
  category: 'text'
});

module.exports = mongoose.model('Surgery', surgerySchema);
