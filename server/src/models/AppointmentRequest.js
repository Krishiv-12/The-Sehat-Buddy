const mongoose = require('mongoose');

const appointmentRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    requestType: {
      type: String,
      enum: ['DOCTOR', 'HOSPITAL', 'LAB_TEST', 'SURGERY', 'CARE_SERVICE'],
      required: true
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor'
    },
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital'
    },
    labTestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LabTest'
    },
    surgeryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Surgery'
    },
    careServiceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CareService'
    },
    patientName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    preferredDate: { type: Date },
    preferredTime: { type: String, trim: true },
    message: { type: String, trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['PENDING', 'CONTACTED', 'CONFIRMED', 'CANCELLED', 'COMPLETED'],
      default: 'PENDING'
    },
    adminNotes: { type: String, trim: true },
    contactedAt: { type: Date },
    resolvedAt: { type: Date }
  },
  { timestamps: true }
);

// Indexes
appointmentRequestSchema.index({ userId: 1 });
appointmentRequestSchema.index({ status: 1 });
appointmentRequestSchema.index({ requestType: 1 });
appointmentRequestSchema.index({ createdAt: -1 });

module.exports = mongoose.model('AppointmentRequest', appointmentRequestSchema);
