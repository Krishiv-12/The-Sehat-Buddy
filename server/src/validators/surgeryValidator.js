const { z } = require('zod');
const mongoose = require('mongoose');

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

const createSurgerySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').trim(),
  shortDescription: z.string().max(300, 'Short description must not exceed 300 characters').trim().optional(),
  description: z.string().trim().optional(),
  category: z.string().min(2, 'Category is required and must be at least 2 characters').trim(),
  speciality: objectIdSchema.optional(),
  commonIndications: z.array(z.string().trim()).optional(),
  procedureOverview: z.string().trim().optional(),
  preparationInstructions: z.string().trim().optional(),
  recoveryInformation: z.string().trim().optional(),
  risksAndConsiderations: z.string().trim().optional(),
  estimatedDuration: z.string().trim().optional(),
  estimatedCostMin: z.number().min(0, 'Minimum estimated cost cannot be negative').optional(),
  estimatedCostMax: z.number().min(0, 'Maximum estimated cost cannot be negative').optional(),
  isPopular: z.boolean().optional(),
  isActive: z.boolean().optional(),
}).refine(data => {
  if (data.estimatedCostMin !== undefined && data.estimatedCostMax !== undefined) {
    return data.estimatedCostMax >= data.estimatedCostMin;
  }
  return true;
}, {
  message: "estimatedCostMax cannot be less than estimatedCostMin",
  path: ["estimatedCostMax"]
});

const updateSurgerySchema = z.object({
  name: z.string().min(2).trim().optional(),
  shortDescription: z.string().max(300).trim().optional(),
  description: z.string().trim().optional(),
  category: z.string().min(2).trim().optional(),
  speciality: objectIdSchema.optional().nullable(),
  commonIndications: z.array(z.string().trim()).optional(),
  procedureOverview: z.string().trim().optional(),
  preparationInstructions: z.string().trim().optional(),
  recoveryInformation: z.string().trim().optional(),
  risksAndConsiderations: z.string().trim().optional(),
  estimatedDuration: z.string().trim().optional(),
  estimatedCostMin: z.number().min(0).optional(),
  estimatedCostMax: z.number().min(0).optional(),
  isPopular: z.boolean().optional(),
}).refine(data => {
  if (data.estimatedCostMin !== undefined && data.estimatedCostMax !== undefined) {
    return data.estimatedCostMax >= data.estimatedCostMin;
  }
  return true; // DB handles the validation if only one field is updated
}, {
  message: "estimatedCostMax cannot be less than estimatedCostMin",
  path: ["estimatedCostMax"]
});

const updateSurgeryStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

module.exports = {
  createSurgerySchema,
  updateSurgerySchema,
  updateSurgeryStatusSchema,
};
