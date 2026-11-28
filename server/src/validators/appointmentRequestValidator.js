const { z } = require('zod');
const mongoose = require('mongoose');

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid ObjectId',
});

const createAppointmentRequestSchema = z.object({
  requestType: z.enum(['DOCTOR', 'HOSPITAL', 'LAB_TEST', 'SURGERY', 'CARE_SERVICE'], { required_error: 'requestType is required and must be valid' }),
  doctorId: objectIdSchema.optional(),
  hospitalId: objectIdSchema.optional(),
  labTestId: objectIdSchema.optional(),
  surgeryId: objectIdSchema.optional(),
  careServiceId: objectIdSchema.optional(),
  patientName: z.string().min(2, 'Patient name must be at least 2 characters').trim(),
  mobile: z.string().min(10, 'Mobile number must be at least 10 digits').max(15).trim(),
  email: z.string().email('Invalid email address').trim().toLowerCase(),
  preferredDate: z.string().datetime().optional().or(z.date().optional()),
  preferredTime: z.string().trim().optional(),
  message: z.string().max(1000, 'Message cannot exceed 1000 characters').trim().optional(),
}).refine(data => {
  // Business validation for required target ID based on requestType
  switch (data.requestType) {
    case 'DOCTOR':
      return !!data.doctorId;
    case 'HOSPITAL':
      return !!data.hospitalId;
    case 'LAB_TEST':
      return !!data.labTestId;
    case 'SURGERY':
      return !!data.surgeryId;
    case 'CARE_SERVICE':
      return !!data.careServiceId;
    default:
      return false;
  }
}, {
  message: 'Missing required target ID for the specified requestType',
  path: ['requestType']
});

const updateAppointmentStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONTACTED', 'CONFIRMED', 'CANCELLED', 'COMPLETED'], { required_error: 'Status is required' }),
});

const updateAppointmentNotesSchema = z.object({
  adminNotes: z.string().trim().optional(),
});

module.exports = {
  createAppointmentRequestSchema,
  updateAppointmentStatusSchema,
  updateAppointmentNotesSchema
};
