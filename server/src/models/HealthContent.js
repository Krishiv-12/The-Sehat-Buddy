const mongoose = require('mongoose');

const healthContentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 500 },
    content: { type: String, required: true },
    featuredImage: { type: String, trim: true },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Speciality',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: { 
      type: String, 
      enum: ['DRAFT', 'PUBLISHED'], 
      default: 'DRAFT' 
    },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    publishedAt: { type: Date }
  },
  { timestamps: true }
);

// Indexes
healthContentSchema.index({ category: 1 });
healthContentSchema.index({ speciality: 1 });
healthContentSchema.index({ status: 1 });
healthContentSchema.index({ isFeatured: 1 });
healthContentSchema.index({ isActive: 1 });
healthContentSchema.index({ publishedAt: -1 });

// Text Index for Search
healthContentSchema.index({
  title: 'text',
  excerpt: 'text',
  tags: 'text'
});

module.exports = mongoose.model('HealthContent', healthContentSchema);
