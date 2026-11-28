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
const optionalEmail = z.preprocess(emptyToUndefined, z.string().trim().email('Invalid email address').toLowerCase().optional());
const optionalYear = z.preprocess(
  (val) => (val === '' || val === null || val === undefined || Number(val) === 0 ? undefined : Number(val)),
  z.number().int().min(1800, 'Year must be 1800 or later').max(new Date().getFullYear(), 'Year cannot be in the future').optional()
);
const optionalBeds = z.preprocess(
  (val) => (val === '' || val === null || val === undefined ? undefined : Number(val)),
  z.number().int().min(0, 'Beds cannot be negative').optional()
);

const createHospitalSchema = z.object({
  // Basic
  name: z.string().min(2, 'Hospital name must be at least 2 characters').trim(),
  logo: optionalUrl,
  coverImage: optionalUrl,
  description: optionalString,

  // Contact
  phone: optionalString,
  email: optionalEmail,
  website: optionalUrl,

  // Location
  address: z.string().min(1, 'Address is required').trim(),
  locality: z.string().min(1, 'Locality is required').trim(),
  city: z.string().min(1, 'City is required').trim(),
  state: z.string().min(1, 'State is required').trim(),
  pincode: z.string().min(1, 'Pincode is required').trim(),
  latitude: z.preprocess((v) => (v === '' || v === null || v === undefined ? undefined : Number(v)), z.number().optional()),
  longitude: z.preprocess((v) => (v === '' || v === null || v === undefined ? undefined : Number(v)), z.number().optional()),

  // Hospital Info
  hospitalType: z.enum(['CLINIC', 'POLYCLINIC', 'NURSING_HOME', 'GENERAL_HOSPITAL', 'MULTISPECIALITY', 'SUPERSPECIALITY']),
  establishedYear: optionalYear,
  numberOfBeds: optionalBeds,
  specialities: z.array(objectIdSchema)
    .refine((items) => new Set(items).size === items.length, { message: 'Specialities must be unique' })
    .optional(),
  facilities: z.array(z.string().min(1).trim()).optional(),
  emergencyAvailable: z.boolean().optional(),
  is24x7: z.boolean().optional(),

  isActive: z.boolean().optional(),
});

const updateHospitalSchema = createHospitalSchema.partial();

const updateHospitalStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' }),
});

const associateDoctorSchema = z.object({
  doctorId: objectIdSchema,
});

module.exports = {
  createHospitalSchema,
  updateHospitalSchema,
  updateHospitalStatusSchema,
  associateDoctorSchema,
};
