const { z } = require('zod');

const createSpecialitySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').trim(),
  description: z.string().trim().optional(),
  image: z.string().url('Must be a valid URL').optional(),
  isActive: z.boolean().optional(),
});

const updateSpecialitySchema = z.object({
  name: z.string().min(2).trim().optional(),
  description: z.string().trim().optional(),
  image: z.string().url().optional(),
});

const updateStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

module.exports = {
  createSpecialitySchema,
  updateSpecialitySchema,
  updateStatusSchema,
};
