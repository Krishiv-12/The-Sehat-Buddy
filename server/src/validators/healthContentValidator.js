const { z } = require('zod');
const mongoose = require('mongoose');

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

// Helper to remove empty strings from array
const cleanTags = (tags) => {
  if (!tags) return undefined;
  return Array.from(new Set(tags.map(t => t.trim()).filter(t => t.length > 0)));
};

const createHealthContentSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').trim(),
  excerpt: z.string().min(5, 'Excerpt is required').max(500, 'Excerpt must not exceed 500 characters').trim(),
  content: z.string().min(10, 'Content is required').trim(),
  featuredImage: z.string().url('Invalid featured image URL').optional().or(z.literal('')),
  category: z.string().min(2, 'Category is required').trim(),
  tags: z.array(z.string()).optional().transform(cleanTags),
  speciality: objectIdSchema.optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

const updateHealthContentSchema = z.object({
  title: z.string().min(2).trim().optional(),
  excerpt: z.string().min(5).max(500).trim().optional(),
  content: z.string().min(10).trim().optional(),
  featuredImage: z.string().url().optional().or(z.literal('')),
  category: z.string().min(2).trim().optional(),
  tags: z.array(z.string()).optional().transform(cleanTags),
  speciality: objectIdSchema.optional().nullable(),
  isFeatured: z.boolean().optional(),
  // status is updated via specific route usually, but can be allowed here
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
});

const updateHealthContentStatusSchema = z.object({
  status: z.enum(['DRAFT', 'PUBLISHED'], { required_error: 'Status is required' }),
});

const updateHealthContentFeaturedSchema = z.object({
  isFeatured: z.boolean({ required_error: 'isFeatured is required' }),
});

module.exports = {
  createHealthContentSchema,
  updateHealthContentSchema,
  updateHealthContentStatusSchema,
  updateHealthContentFeaturedSchema
};
