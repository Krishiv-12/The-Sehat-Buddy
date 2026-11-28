const { z } = require('zod');
const mongoose = require('mongoose');

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

const locationSchema = z.object({
  city: z.string().min(2, 'City is required').trim(),
  state: z.string().min(2, 'State is required').trim(),
});

const createCareServiceSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').trim(),
  shortDescription: z.string().min(5, 'Short description is required').max(300, 'Short description must not exceed 300 characters').trim(),
  description: z.string().min(10, 'Description is required').trim(),
  category: z.string().min(2, 'Category is required').trim(),
  serviceType: z.string().min(2, 'Service type is required').trim(),
  featuredImage: z.string().url('Invalid featured image URL').optional().or(z.literal('')),
  speciality: objectIdSchema.optional(),
  availableLocations: z.array(locationSchema).optional(),
  estimatedStartingPrice: z.number().min(0, 'Estimated starting price cannot be negative').optional(),
  duration: z.string().trim().optional(),
  isPopular: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

const updateCareServiceSchema = z.object({
  name: z.string().min(2).trim().optional(),
  shortDescription: z.string().min(5).max(300).trim().optional(),
  description: z.string().min(10).trim().optional(),
  category: z.string().min(2).trim().optional(),
  serviceType: z.string().min(2).trim().optional(),
  featuredImage: z.string().url().optional().or(z.literal('')),
  speciality: objectIdSchema.optional().nullable(),
  availableLocations: z.array(locationSchema).optional(),
  estimatedStartingPrice: z.number().min(0).optional(),
  duration: z.string().trim().optional(),
});

const updateCareServiceStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

const updateCareServiceFeaturedSchema = z.object({
  isFeatured: z.boolean({ required_error: 'isFeatured is required' }),
});

const updateCareServicePopularSchema = z.object({
  isPopular: z.boolean({ required_error: 'isPopular is required' }),
});

module.exports = {
  createCareServiceSchema,
  updateCareServiceSchema,
  updateCareServiceStatusSchema,
  updateCareServiceFeaturedSchema,
  updateCareServicePopularSchema
};
