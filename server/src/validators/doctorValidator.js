const { z } = require('zod');
const mongoose = require('mongoose');

// Helper to validate ObjectId
const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

// Preprocessor helpers that treat empty string, whitespace-only, or null as undefined
const emptyToUndefined = (val) =>
  typeof val === 'string' && val.trim() === '' ? undefined : val === null ? undefined : val;

const optionalString = z.preprocess(emptyToUndefined, z.string().trim().optional());
const optionalUrl = z.preprocess(emptyToUndefined, z.string().trim().url('Must be a valid URL').optional());

const locationSchema = z.object({
  hospitalId: objectIdSchema.optional(),
  address: z.string().min(1, 'Address is required').trim(),
  locality: z.string().min(1, 'Locality is required').trim(),
  city: z.string().min(1, 'City is required').trim(),
  state: z.string().min(1, 'State is required').trim(),
  pincode: z.string().min(1, 'Pincode is required').trim(),
});

const availabilitySchema = z.object({
  day: z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
});

const createDoctorSchema = z.object({
  firstName: z.string().min(2, 'First name is required (min 2 chars)').trim(),
  lastName: z.string().min(1, 'Last name is required').trim(),
  profileImage: optionalUrl,
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  
  specialities: z.array(objectIdSchema)
    .min(1, 'At least one speciality is required')
    .refine((items) => new Set(items).size === items.length, {
      message: 'Specialities must be unique',
    }),
  qualifications: z.array(z.string().min(1, 'Qualification cannot be empty'))
    .min(1, 'At least one qualification is required'),
  experience: z.preprocess((v) => Number(v), z.number().min(0, 'Experience must be a positive number')),
  registrationNumber: optionalString,
  registrationCouncil: optionalString,
  languages: z.array(z.string().min(1)).optional(),
  about: optionalString,

  consultationFee: z.preprocess((v) => Number(v), z.number().min(0, 'Fee cannot be negative')),
  consultationType: z.enum(['ONLINE', 'IN_PERSON', 'BOTH']).default('IN_PERSON'),

  locations: z.array(locationSchema).optional(),
  availability: z.array(availabilitySchema).optional(),

  isActive: z.boolean().optional(),
});

const updateDoctorSchema = createDoctorSchema.partial();

const updateStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

module.exports = {
  createDoctorSchema,
  updateDoctorSchema,
  updateStatusSchema,
};
