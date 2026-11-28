const express = require('express');
const appointmentRequestController = require('../controllers/appointmentRequestController');
const userController = require('../controllers/userController');
const validateRequest = require('../middleware/validateRequest');
const { createAppointmentRequestSchema } = require('../validators/appointmentRequestValidator');
const requireAuth = require('../middleware/authMiddleware');

const router = express.Router();

// All user routes require authentication
router.use(requireAuth);

// Profile
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);

// Appointment Requests
router.post('/appointment-requests', validateRequest(createAppointmentRequestSchema), appointmentRequestController.createRequest);
router.get('/appointment-requests', appointmentRequestController.getMyRequests);
router.get('/appointment-requests/:id', appointmentRequestController.getRequestById);
router.patch('/appointment-requests/:id/cancel', appointmentRequestController.cancelRequest);

module.exports = router;
