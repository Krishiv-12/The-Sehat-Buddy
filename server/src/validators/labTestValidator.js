const { z } = require('zod');
const mongoose = require('mongoose');

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

const createLabTestSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').trim(),
  shortDescription: z.string().trim().optional(),
  description: z.string().trim().optional(),
  category: z.string().min(2, 'Category is required and must be at least 2 characters').trim(),
  sampleType: z.string().trim().optional(),
  preparationInstructions: z.string().trim().optional(),
  reportTime: z.string().trim().optional(),
  price: z.number().min(0, 'Price cannot be negative'),
  discountedPrice: z.number().min(0, 'Discounted price cannot be negative').optional(),
  parametersCovered: z.array(z.string().trim()).optional(),
  speciality: objectIdSchema.optional(),
  isPopular: z.boolean().optional(),
  isActive: z.boolean().optional(),
}).refine(data => {
  if (data.discountedPrice !== undefined && data.discountedPrice > data.price) {
    return false;
  }
  return true;
}, {
  message: "Discounted price cannot be greater than the original price",
  path: ["discountedPrice"]
});

const updateLabTestSchema = z.object({
  name: z.string().min(2).trim().optional(),
  shortDescription: z.string().trim().optional(),
  description: z.string().trim().optional(),
  category: z.string().min(2).trim().optional(),
  sampleType: z.string().trim().optional(),
  preparationInstructions: z.string().trim().optional(),
  reportTime: z.string().trim().optional(),
  price: z.number().min(0).optional(),
  discountedPrice: z.number().min(0).optional(),
  parametersCovered: z.array(z.string().trim()).optional(),
  speciality: objectIdSchema.optional().nullable(),
  isPopular: z.boolean().optional(),
}).refine(data => {
  if (data.price !== undefined && data.discountedPrice !== undefined) {
    return data.discountedPrice <= data.price;
  }
  return true; // If only one is provided, DB validation will catch any violation
}, {
  message: "Discounted price cannot be greater than the updated price",
  path: ["discountedPrice"]
});

const updateLabTestStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

module.exports = {
  createLabTestSchema,
  updateLabTestSchema,
  updateLabTestStatusSchema,
};
